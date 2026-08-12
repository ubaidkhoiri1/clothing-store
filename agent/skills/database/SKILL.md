# Database Skill

## Purpose

Use this skill when creating, modifying, querying, or reviewing the application's database.

The application is an e-commerce clothing store.

The database must preserve data integrity, consistency, and historical accuracy.

## Database Architecture

Follow the database technology and ORM configured in the repository.

Do not introduce another ORM or database abstraction without justification.

Before changing the database:

1. Inspect the existing schema.
2. Inspect existing migrations.
3. Inspect database configuration.
4. Inspect existing repositories/services.
5. Search for related models.

## Core Domain

The application is expected to contain concepts such as:

```text
User
Address
Category
Product
ProductVariant
Cart
CartItem
Order
OrderItem
Payment
```

Do not assume every table must exist immediately.

Implement only what the current feature requires.

## Product Model

A product represents the base product.

Example:

```text
Basic T-Shirt
```

A product may have multiple variants.

## Product Variant

Variant-specific attributes such as these should belong to the variant when they affect inventory or purchasing:

```text
Color
Size
SKU
Stock
Variant Price
```

Example:

```text
Basic T-Shirt

Black / S / SKU-001 / Stock 10
Black / M / SKU-002 / Stock 15
Black / L / SKU-003 / Stock 20
White / S / SKU-004 / Stock 8
```

Do not store all variant stock in a single product-level stock field.

## Inventory

Stock belongs to the purchasable variant.

When processing an order:

1. Verify the variant exists.
2. Verify the variant is active.
3. Verify sufficient stock.
4. Create the order.
5. Update inventory safely.
6. Preserve the purchased quantity.

Avoid race conditions when multiple customers purchase the same variant.

## Orders

Orders must preserve historical information.

Do not calculate historical order information from the current product record.

An order item should preserve relevant purchase-time information such as:

```text
Product
Variant
Product name
Variant description
Unit price
Quantity
Subtotal
```

If the product price changes later, existing orders must not change.

## Money

Do not use floating-point arithmetic for monetary values when the database/application architecture provides a safer representation.

Prefer integer minor units when appropriate.

For example:

```text
149000
```

represents:

```text
Rp149.000
```

Follow the project's established money representation consistently.

## Relationships

Use explicit relationships.

Typical relationship:

```text
User
 ├── Address
 ├── Cart
 │    └── CartItem
 └── Order
      └── OrderItem

Category
 └── Product
      └── ProductVariant
```

Avoid duplicated relationships unless there is a clear reason.

## Constraints

Use database constraints where appropriate.

Examples:

* Unique email.
* Unique SKU.
* Unique product slug.
* Non-negative stock.
* Required foreign keys.
* Appropriate cascading behavior.

Do not rely entirely on application-level validation for fundamental database integrity.

## Migrations

Database schema changes must use migrations.

Never silently modify the production schema manually.

Before creating a migration:

1. Understand the current schema.
2. Create the smallest necessary migration.
3. Review the generated migration.
4. Test migration locally.

## Seed Data

If seed data is required:

* Keep it deterministic.
* Do not include real credentials.
* Do not include production customer data.
* Use clearly fake development data.

## Queries

Avoid unnecessary queries.

Look for:

* N+1 queries.
* Repeated queries.
* Unnecessary full-table scans.
* Missing pagination.
* Fetching data that is not needed.

Use appropriate indexes when justified by actual query patterns.

## Transactions

Use database transactions for operations that must succeed or fail together.

Examples:

```text
Create order
+
Create order items
+
Update inventory
```

These operations should maintain consistency.

## Authentication Data

Never store plaintext passwords.

Use the authentication system configured by the application.

Do not create a custom password hashing system unless explicitly required.

## Production Safety

Never execute destructive database operations against production without explicit authorization.

Do not:

* Drop production tables.
* Delete production data.
* Reset production databases.
* Run destructive migrations blindly.

## Verification

After database changes:

1. Run migrations locally.
2. Verify schema.
3. Run relevant tests.
4. Test affected queries.
5. Test important business rules.
6. Review migration files.

Never claim database work is complete without verifying the migration and affected functionality.
