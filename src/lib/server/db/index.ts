import { createClient, type Client } from '@libsql/client';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { initialProducts } from './products.data';

const DB_DIR = path.resolve('data');
if (!fs.existsSync(DB_DIR)) {
	fs.mkdirSync(DB_DIR, { recursive: true });
}

const DB_PATH = path.join(DB_DIR, 'clothing_store.db');

export const db: Client = createClient({
	url: `file:${DB_PATH.replace(/\\/g, '/')}`
});

let isInitialized = false;

function hashPassword(password: string): string {
	const salt = crypto.randomBytes(16).toString('hex');
	const derivedKey = crypto.scryptSync(password, salt, 64);
	return `${salt}:${derivedKey.toString('hex')}`;
}

/**
 * Ensures tables exist and initial data is seeded.
 */
export async function initDatabase(): Promise<void> {
	if (isInitialized) return;

	// 1. Create tables and indexes
	await db.execute(`
		CREATE TABLE IF NOT EXISTS products (
			id TEXT PRIMARY KEY,
			slug TEXT UNIQUE NOT NULL,
			title TEXT NOT NULL,
			subtitle TEXT,
			description TEXT,
			details TEXT NOT NULL,
			care_instructions TEXT NOT NULL,
			category TEXT NOT NULL,
			base_price REAL NOT NULL,
			compare_at_price REAL,
			images TEXT NOT NULL,
			featured INTEGER DEFAULT 0,
			is_new_arrival INTEGER DEFAULT 0,
			tags TEXT NOT NULL,
			rating REAL DEFAULT 0,
			reviews_count INTEGER DEFAULT 0,
			created_at TEXT NOT NULL,
			updated_at TEXT NOT NULL
		);
	`);

	await db.execute(`
		CREATE TABLE IF NOT EXISTS product_variants (
			id TEXT PRIMARY KEY,
			product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
			sku TEXT UNIQUE NOT NULL,
			size TEXT NOT NULL,
			color TEXT NOT NULL,
			color_hex TEXT NOT NULL,
			stock INTEGER NOT NULL DEFAULT 0,
			price_adjustment REAL DEFAULT 0,
			created_at TEXT NOT NULL
		);
	`);

	await db.execute(`
		CREATE TABLE IF NOT EXISTS orders (
			id TEXT PRIMARY KEY,
			created_at TEXT NOT NULL,
			status TEXT NOT NULL,
			customer_full_name TEXT NOT NULL,
			customer_email TEXT NOT NULL,
			customer_phone TEXT,
			customer_address TEXT NOT NULL,
			customer_city TEXT NOT NULL,
			customer_postal_code TEXT NOT NULL,
			customer_country TEXT NOT NULL,
			customer_notes TEXT,
			subtotal REAL NOT NULL,
			shipping_fee REAL NOT NULL,
			discount_amount REAL NOT NULL DEFAULT 0,
			total_amount REAL NOT NULL,
			payment_method TEXT NOT NULL,
			estimated_delivery TEXT NOT NULL
		);
	`);

	await db.execute(`
		CREATE TABLE IF NOT EXISTS order_items (
			id TEXT PRIMARY KEY,
			order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
			product_id TEXT NOT NULL,
			variant_id TEXT NOT NULL,
			product_title TEXT NOT NULL,
			product_slug TEXT NOT NULL,
			image_url TEXT NOT NULL,
			size TEXT NOT NULL,
			color TEXT NOT NULL,
			unit_price REAL NOT NULL,
			quantity INTEGER NOT NULL,
			subtotal REAL NOT NULL
		);
	`);

	// Users & Authentication Tables
	await db.execute(`
		CREATE TABLE IF NOT EXISTS users (
			id TEXT PRIMARY KEY,
			email TEXT UNIQUE NOT NULL,
			password_hash TEXT NOT NULL,
			full_name TEXT NOT NULL,
			role TEXT NOT NULL DEFAULT 'customer',
			created_at TEXT NOT NULL,
			updated_at TEXT NOT NULL
		);
	`);

	await db.execute(`
		CREATE TABLE IF NOT EXISTS sessions (
			id TEXT PRIMARY KEY,
			user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
			expires_at TEXT NOT NULL,
			created_at TEXT NOT NULL
		);
	`);

	await db.execute(`
		CREATE TABLE IF NOT EXISTS password_resets (
			id TEXT PRIMARY KEY,
			user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
			token TEXT UNIQUE NOT NULL,
			expires_at TEXT NOT NULL,
			created_at TEXT NOT NULL,
			used INTEGER DEFAULT 0
		);
	`);

	await db.execute(`CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);`);
	await db.execute(`CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);`);
	await db.execute(`CREATE INDEX IF NOT EXISTS idx_products_featured ON products(featured);`);
	await db.execute(`CREATE INDEX IF NOT EXISTS idx_products_new_arrival ON products(is_new_arrival);`);
	await db.execute(`CREATE INDEX IF NOT EXISTS idx_variants_product_id ON product_variants(product_id);`);
	await db.execute(`CREATE INDEX IF NOT EXISTS idx_variants_sku ON product_variants(sku);`);
	await db.execute(`CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);`);
	await db.execute(`CREATE INDEX IF NOT EXISTS idx_orders_customer_email ON orders(customer_email);`);
	await db.execute(`CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);`);
	await db.execute(`CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);`);
	await db.execute(`CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);`);
	await db.execute(`CREATE INDEX IF NOT EXISTS idx_password_resets_token ON password_resets(token);`);

	// 2. Seed initial catalog if empty
	const countResult = await db.execute('SELECT COUNT(*) as count FROM products');
	const productCount = Number(countResult.rows[0]?.count || 0);

	if (productCount === 0) {
		const now = new Date().toISOString();
		
		for (const prod of initialProducts) {
			await db.execute({
				sql: `
					INSERT INTO products (
						id, slug, title, subtitle, description, details, care_instructions,
						category, base_price, compare_at_price, images, featured, is_new_arrival,
						tags, rating, reviews_count, created_at, updated_at
					) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
				`,
				args: [
					prod.id,
					prod.slug,
					prod.title,
					prod.subtitle || null,
					prod.description,
					JSON.stringify(prod.details || []),
					JSON.stringify(prod.careInstructions || []),
					prod.category,
					prod.basePrice,
					prod.compareAtPrice ?? null,
					JSON.stringify(prod.images || []),
					prod.featured ? 1 : 0,
					prod.isNewArrival ? 1 : 0,
					JSON.stringify(prod.tags || []),
					prod.rating || 0,
					prod.reviewsCount || 0,
					now,
					now
				]
			});

			for (const v of prod.variants) {
				await db.execute({
					sql: `
						INSERT INTO product_variants (
							id, product_id, sku, size, color, color_hex, stock, price_adjustment, created_at
						) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
					`,
					args: [
						v.id,
						prod.id,
						v.sku,
						v.size,
						v.color,
						v.colorHex,
						v.stock,
						v.priceAdjustment || 0,
						now
					]
				});
			}
		}
	}

	// 3. Seed default Admin and Customer accounts if not exist
	const adminCountResult = await db.execute("SELECT COUNT(*) as count FROM users WHERE role = 'admin'");
	const adminCount = Number(adminCountResult.rows[0]?.count || 0);

	if (adminCount === 0) {
		const now = new Date().toISOString();

		// Default Admin: admin@atelier.studio / adminpassword123
		await db.execute({
			sql: `
				INSERT INTO users (id, email, password_hash, full_name, role, created_at, updated_at)
				VALUES (?, ?, ?, ?, ?, ?, ?)
			`,
			args: [
				'usr-admin-001',
				'admin@atelier.studio',
				hashPassword('adminpassword123'),
				'Atelier Administrator',
				'admin',
				now,
				now
			]
		});

		// Default Customer: customer@atelier.studio / customerpassword123
		await db.execute({
			sql: `
				INSERT INTO users (id, email, password_hash, full_name, role, created_at, updated_at)
				VALUES (?, ?, ?, ?, ?, ?, ?)
			`,
			args: [
				'usr-cust-001',
				'customer@atelier.studio',
				hashPassword('customerpassword123'),
				'Sophia Laurent',
				'customer',
				now,
				now
			]
		});
	}

	isInitialized = true;
}
