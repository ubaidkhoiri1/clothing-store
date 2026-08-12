# Security Rules

Security is a mandatory requirement for every task.

Never sacrifice security for convenience.

## Secrets

Never hardcode:

- API keys
- Passwords
- Access tokens
- Private keys
- Database credentials
- Session secrets
- Payment credentials

Secrets must be stored in environment variables or the project's approved secret-management mechanism.

Never commit `.env` files containing real secrets.

Never print secrets in logs.

Never expose server-side secrets to client-side code.

## Authentication

Authentication and authorization are different concerns.

Authentication answers:

"Who is the user?"

Authorization answers:

"What is this user allowed to do?"

Always enforce authorization on the server.

Never rely only on client-side checks for protected functionality.

## Admin Access

Admin functionality must be protected server-side.

Do not assume that hiding an admin button is sufficient security.

Every sensitive admin operation must verify:

- User authentication.
- User role.
- Required permissions.

## User Input

Treat all external input as untrusted.

Validate:

- Form input.
- URL parameters.
- Query parameters.
- Request bodies.
- Headers.
- Uploaded files.
- Webhook payloads.

Use the project's established validation library and patterns.

Never trust client-provided:

- Prices.
- Discounts.
- Stock quantities.
- User roles.
- Order totals.
- Payment status.

## Database

Use parameterized queries or the project's ORM/query builder.

Never construct SQL queries by directly concatenating untrusted input.

Do not expose database credentials to the browser.

Do not modify production data directly unless explicitly authorized.

## E-commerce Security

Never trust values calculated by the client.

For example:

The client may send:

```text
quantity = 3
productId = 123