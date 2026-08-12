# E-commerce Skill

## Purpose

Use this skill when implementing business logic or user experiences related to the clothing store.

The application sells physical clothing products online.

Business logic must be implemented consistently and securely.

## Product

A product represents a clothing item.

Example:

```text
Basic T-Shirt
Oversized Hoodie
Straight Jeans
Summer Dress
```

A product may have:

* Name.
* Slug.
* Description.
* Category.
* Images.
* Base price.
* Variants.
* Status.

## Product Variants

Clothing products commonly have variants.

Variants may include:

```text
Size
Color
SKU
Stock
Price
```

Example:

```text
Basic T-Shirt

Black / S
Black / M
Black / L
White / S
White / M
White / L
```

A customer purchases a specific variant, not merely the base product.

## Product Availability

A product is purchasable only when:

* The product is active.
* The selected variant exists.
* The selected variant is active.
* The selected variant has sufficient stock.

Do not determine availability only from the client.

## Pricing

The server is the source of truth for:

* Product price.
* Variant price.
* Discounts.
* Shipping.
* Taxes when applicable.
* Order total.

Never trust client-provided prices.

The client may submit:

```text
productId
variantId
quantity
```

The server must retrieve authoritative pricing information.

## Cart

Cart items should identify the specific purchasable variant.

A cart item should contain enough information to determine:

```text
Product
Variant
Quantity
```

When displaying the cart, retrieve current product information as appropriate.

Before checkout, validate:

* Product availability.
* Variant availability.
* Current price.
* Current stock.
* Quantity.

## Cart Quantity

Quantity must be:

```text
> 0
```

and must not exceed available stock.

Never trust the browser to enforce quantity limits.

## Checkout

Checkout should follow:

```text
Cart
 ↓
Validate Cart
 ↓
Address
 ↓
Shipping
 ↓
Calculate Total
 ↓
Create Order
 ↓
Payment
 ↓
Payment Verification
 ↓
Order Confirmation
```

The final total must be calculated server-side.

## Orders

An order represents a purchase transaction.

Typical statuses:

```text
PENDING
PAID
PROCESSING
SHIPPED
COMPLETED
CANCELLED
REFUNDED
```

Only allow valid status transitions.

Do not allow arbitrary client-side status changes.

## Order Items

Order items must preserve historical purchase information.

For example:

```text
Product name at purchase
Variant at purchase
Unit price at purchase
Quantity
Subtotal
```

Do not depend on the current product price to display historical orders.

## Inventory

Inventory must be updated safely.

Example:

```text
Before:
Stock = 10

Customer purchases:
Quantity = 2

After:
Stock = 8
```

Do not allow stock to become negative.

Consider concurrency when multiple customers purchase the same variant.

## Payment

Payment status must be verified server-side.

Never trust:

```text
paymentStatus = "paid"
```

sent directly from the browser.

Use the payment provider's official verification mechanism and webhook/callback where appropriate.

Payment and order status must remain consistent.

## Discounts

If discounts are implemented:

* Validate eligibility server-side.
* Validate expiration.
* Validate usage limits.
* Calculate discounts server-side.
* Never trust the client-provided discount amount.

## Shipping

Shipping calculations should be centralized.

Do not duplicate shipping calculations across multiple UI components.

The final shipping cost must be included in the authoritative server-side order calculation.

## Customer Experience

Important storefront states:

```text
Loading
Empty
Available
Out of Stock
Error
Success
```

Product pages should clearly show:

* Price.
* Variant selection.
* Stock status.
* Quantity.
* Add to cart action.

Do not allow adding an unavailable variant to the cart.

## Admin

Admins may manage:

* Products.
* Categories.
* Product variants.
* Stock.
* Orders.
* Customers.

Admin operations must be authorized server-side.

## Business Rule Priority

When business requirements conflict with convenience:

1. Data integrity.
2. Security.
3. Financial correctness.
4. Inventory correctness.
5. User experience.
6. Performance.
7. Convenience.

## Verification

Every significant e-commerce feature should include tests for its business rules.

Especially test:

* Pricing.
* Stock.
* Variants.
* Cart.
* Checkout.
* Orders.
* Payment state.
* Authorization.
