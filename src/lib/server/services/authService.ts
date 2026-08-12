import crypto from 'node:crypto';
import { db, initDatabase } from '$lib/server/db';
import type { User, UserRole } from '$lib/types';

interface UserRow {
	id: string;
	email: string;
	password_hash: string;
	full_name: string;
	role: string;
	created_at: string;
	updated_at: string;
}

interface SessionRow {
	id: string;
	user_id: string;
	expires_at: string;
	created_at: string;
}

export function hashPassword(password: string): string {
	const salt = crypto.randomBytes(16).toString('hex');
	const derivedKey = crypto.scryptSync(password, salt, 64);
	return `${salt}:${derivedKey.toString('hex')}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
	const [salt, key] = storedHash.split(':');
	if (!salt || !key) return false;

	const keyBuffer = Buffer.from(key, 'hex');
	const derivedKey = crypto.scryptSync(password, salt, 64);

	if (keyBuffer.length !== derivedKey.length) {
		return false;
	}

	return crypto.timingSafeEqual(keyBuffer, derivedKey);
}

function rowToUser(row: UserRow): User {
	return {
		id: row.id,
		email: row.email,
		fullName: row.full_name,
		role: row.role as UserRole,
		createdAt: row.created_at
	};
}

export const authService = {
	/**
	 * Register a new customer user
	 */
	async registerUser(params: {
		email: string;
		password: string;
		fullName: string;
		role?: UserRole;
	}): Promise<{ success: boolean; user?: User; error?: string }> {
		await initDatabase();

		const email = params.email.trim().toLowerCase();
		if (!email || !email.includes('@')) {
			return { success: false, error: 'Please provide a valid email address.' };
		}

		if (!params.password || params.password.length < 6) {
			return { success: false, error: 'Password must be at least 6 characters long.' };
		}

		if (!params.fullName || params.fullName.trim().length === 0) {
			return { success: false, error: 'Full Name is required.' };
		}

		// Check duplicate email
		const existingResult = await db.execute({
			sql: 'SELECT id FROM users WHERE LOWER(email) = ? LIMIT 1',
			args: [email]
		});

		if (existingResult.rows.length > 0) {
			return { success: false, error: 'An account with this email address already exists.' };
		}

		const userId = `usr-${crypto.randomBytes(8).toString('hex')}`;
		const passwordHash = hashPassword(params.password);
		const role: UserRole = params.role || 'customer';
		const now = new Date().toISOString();

		await db.execute({
			sql: `
				INSERT INTO users (id, email, password_hash, full_name, role, created_at, updated_at)
				VALUES (?, ?, ?, ?, ?, ?, ?)
			`,
			args: [userId, email, passwordHash, params.fullName.trim(), role, now, now]
		});

		const user: User = {
			id: userId,
			email,
			fullName: params.fullName.trim(),
			role,
			createdAt: now
		};

		return { success: true, user };
	},

	/**
	 * Authenticate user credentials and return a new session
	 */
	async loginUser(params: {
		email: string;
		password: string;
	}): Promise<{
		success: boolean;
		user?: User;
		sessionId?: string;
		error?: string;
	}> {
		await initDatabase();

		const email = params.email.trim().toLowerCase();
		if (!email || !params.password) {
			return { success: false, error: 'Please provide both email and password.' };
		}

		const result = await db.execute({
			sql: 'SELECT * FROM users WHERE LOWER(email) = ? LIMIT 1',
			args: [email]
		});

		if (result.rows.length === 0) {
			return { success: false, error: 'Invalid email or password.' };
		}

		const userRow = result.rows[0] as unknown as UserRow;
		const isValidPassword = verifyPassword(params.password, userRow.password_hash);

		if (!isValidPassword) {
			return { success: false, error: 'Invalid email or password.' };
		}

		// Create session
		const session = await this.createSession(userRow.id);
		const user = rowToUser(userRow);

		return { success: true, user, sessionId: session.id };
	},

	/**
	 * Create a new cryptographic session token for a user
	 */
	async createSession(userId: string): Promise<{ id: string; expiresAt: string }> {
		await initDatabase();

		const sessionId = crypto.randomBytes(32).toString('hex');
		const now = new Date();
		// 30 days session
		const expiresAt = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString();

		await db.execute({
			sql: `
				INSERT INTO sessions (id, user_id, expires_at, created_at)
				VALUES (?, ?, ?, ?)
			`,
			args: [sessionId, userId, expiresAt, now.toISOString()]
		});

		return { id: sessionId, expiresAt };
	},

	/**
	 * Validate session token and return user if active
	 */
	async validateSession(sessionId: string): Promise<User | null> {
		if (!sessionId || sessionId.trim().length === 0) return null;

		await initDatabase();

		const result = await db.execute({
			sql: `
				SELECT u.* FROM sessions s
				JOIN users u ON s.user_id = u.id
				WHERE s.id = ? AND s.expires_at > ?
				LIMIT 1
			`,
			args: [sessionId, new Date().toISOString()]
		});

		if (result.rows.length === 0) {
			return null;
		}

		const userRow = result.rows[0] as unknown as UserRow;
		return rowToUser(userRow);
	},

	/**
	 * Delete a session on logout
	 */
	async deleteSession(sessionId: string): Promise<void> {
		if (!sessionId) return;
		await initDatabase();

		await db.execute({
			sql: 'DELETE FROM sessions WHERE id = ?',
			args: [sessionId]
		});
	},

	/**
	 * Fetch all registered users with their order counts and spending totals
	 */
	async getAllCustomers(): Promise<
		Array<
			User & {
				ordersCount: number;
				totalSpent: number;
			}
		>
	> {
		await initDatabase();

		const result = await db.execute(`
			SELECT 
				u.id,
				u.email,
				u.full_name,
				u.role,
				u.created_at,
				COUNT(o.id) as orders_count,
				COALESCE(SUM(o.total_amount), 0) as total_spent
			FROM users u
			LEFT JOIN orders o ON LOWER(u.email) = LOWER(o.customer_email) AND o.status != 'CANCELLED'
			GROUP BY u.id
			ORDER BY u.created_at DESC
		`);

		interface CustomerRow {
			id: string;
			email: string;
			full_name: string;
			role: string;
			created_at: string;
			orders_count: number;
			total_spent: number;
		}

		const rows = result.rows as unknown as CustomerRow[];
		return rows.map((r) => ({
			id: r.id,
			email: r.email,
			fullName: r.full_name,
			role: r.role as UserRole,
			createdAt: r.created_at,
			ordersCount: Number(r.orders_count || 0),
			totalSpent: Number(r.total_spent || 0)
		}));
	},

	/**
	 * Create a password reset token for a user by email
	 */
	async createPasswordResetToken(email: string): Promise<{ success: boolean; token?: string; error?: string }> {
		if (!email || !email.trim()) {
			return { success: false, error: 'Please enter a valid email address.' };
		}

		await initDatabase();

		const userResult = await db.execute({
			sql: 'SELECT id, email FROM users WHERE LOWER(email) = LOWER(?) LIMIT 1',
			args: [email.trim()]
		});

		if (userResult.rows.length === 0) {
			return { success: false, error: 'No account found with this email address.' };
		}

		const user = userResult.rows[0];
		const userId = user.id as string;
		const resetId = `rst-${crypto.randomBytes(8).toString('hex')}`;
		const token = crypto.randomBytes(32).toString('hex');
		const now = new Date();
		// 1 hour expiration
		const expiresAt = new Date(now.getTime() + 60 * 60 * 1000).toISOString();

		await db.execute({
			sql: `
				INSERT INTO password_resets (id, user_id, token, expires_at, created_at, used)
				VALUES (?, ?, ?, ?, ?, 0)
			`,
			args: [resetId, userId, token, expiresAt, now.toISOString()]
		});

		return { success: true, token };
	},

	/**
	 * Validate if a reset token is valid, unused, and not expired
	 */
	async validateResetToken(token: string): Promise<{ valid: boolean; userId?: string; email?: string; error?: string }> {
		if (!token || !token.trim()) {
			return { valid: false, error: 'Missing or empty reset token.' };
		}

		await initDatabase();

		const result = await db.execute({
			sql: `
				SELECT pr.id, pr.user_id, pr.expires_at, pr.used, u.email
				FROM password_resets pr
				JOIN users u ON pr.user_id = u.id
				WHERE pr.token = ?
				LIMIT 1
			`,
			args: [token.trim()]
		});

		if (result.rows.length === 0) {
			return { valid: false, error: 'Invalid or unrecognized reset token.' };
		}

		const row = result.rows[0];
		const isUsed = Number(row.used) === 1;
		const isExpired = new Date(row.expires_at as string) < new Date();

		if (isUsed) {
			return { valid: false, error: 'This reset token has already been used.' };
		}

		if (isExpired) {
			return { valid: false, error: 'This reset link has expired. Please request a new one.' };
		}

		return { valid: true, userId: row.user_id as string, email: row.email as string };
	},

	/**
	 * Reset password using a validated token
	 */
	async resetPasswordWithToken(token: string, newPassword: string): Promise<{ success: boolean; error?: string }> {
		if (!newPassword || newPassword.length < 6) {
			return { success: false, error: 'Password must be at least 6 characters.' };
		}

		const validation = await this.validateResetToken(token);
		if (!validation.valid || !validation.userId) {
			return { success: false, error: validation.error || 'Invalid reset token.' };
		}

		await initDatabase();

		const newHash = hashPassword(newPassword);
		const now = new Date().toISOString();

		const tx = await db.transaction('write');
		try {
			// Update password
			await tx.execute({
				sql: 'UPDATE users SET password_hash = ?, updated_at = ? WHERE id = ?',
				args: [newHash, now, validation.userId]
			});

			// Mark reset token as used
			await tx.execute({
				sql: 'UPDATE password_resets SET used = 1 WHERE token = ?',
				args: [token.trim()]
			});

			// Invalidate all active sessions for this user for security
			await tx.execute({
				sql: 'DELETE FROM sessions WHERE user_id = ?',
				args: [validation.userId]
			});

			await tx.commit();
			return { success: true };
		} catch (err) {
			await tx.rollback();
			console.error('Error resetting password:', err);
			return { success: false, error: 'Failed to update password.' };
		}
	},

	/**
	 * In-App password change for an authenticated user
	 */
	async changePassword(userId: string, currentPassword: string, newPassword: string): Promise<{ success: boolean; error?: string }> {
		if (!currentPassword || !newPassword) {
			return { success: false, error: 'Please enter both current and new password.' };
		}

		if (newPassword.length < 6) {
			return { success: false, error: 'New password must be at least 6 characters.' };
		}

		await initDatabase();

		const result = await db.execute({
			sql: 'SELECT id, password_hash FROM users WHERE id = ? LIMIT 1',
			args: [userId]
		});

		if (result.rows.length === 0) {
			return { success: false, error: 'User not found.' };
		}

		const row = result.rows[0] as unknown as UserRow;
		const isValid = verifyPassword(currentPassword, row.password_hash);
		if (!isValid) {
			return { success: false, error: 'Current password is incorrect.' };
		}

		const newHash = hashPassword(newPassword);
		const now = new Date().toISOString();

		await db.execute({
			sql: 'UPDATE users SET password_hash = ?, updated_at = ? WHERE id = ?',
			args: [newHash, now, userId]
		});

		return { success: true };
	}
};


