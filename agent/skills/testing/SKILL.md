# Testing Skill

## Purpose

Use this skill when creating, modifying, debugging, or reviewing tests.

Testing must verify both technical behavior and business behavior.

## First Step

Before writing tests:

1. Inspect `package.json`.
2. Identify the installed testing frameworks.
3. Inspect existing tests.
4. Follow existing testing conventions.
5. Reuse existing fixtures and utilities.

Do not introduce a new testing framework unless necessary.

## Test Pyramid

Prefer:

```text
        E2E
       /   \
 Integration
     /       \
   Unit Tests
```

Use the smallest appropriate test type.

## Unit Tests

Use unit tests for deterministic logic such as:

* Price calculations.
* Cart calculations.
* Discount calculations.
* Validation.
* Stock calculations.
* Utility functions.
* Status transitions.

## Integration Tests

Use integration tests for:

* Database operations.
* Server-side services.
* API endpoints.
* Authentication.
* Order creation.
* Inventory updates.

## E2E Tests

Use E2E tests for critical customer journeys.

Example:

```text
Home
 ↓
Product listing
 ↓
Product detail
 ↓
Select size
 ↓
Select color
 ↓
Add to cart
 ↓
Checkout
 ↓
Order confirmation
```

## Product Tests

Test:

* Product creation.
* Product update.
* Product deletion.
* Product visibility.
* Product slug.
* Product variants.
* Product availability.

## Variant Tests

Test:

* Valid size.
* Invalid size.
* Valid color.
* Invalid color.
* Variant availability.
* Variant stock.
* Out-of-stock behavior.

## Cart Tests

Test:

* Add item.
* Remove item.
* Update quantity.
* Duplicate variant handling.
* Quantity validation.
* Stock validation.
* Subtotal calculation.
* Total calculation.

## Checkout Tests

Test:

* Valid checkout.
* Empty cart.
* Invalid address.
* Out-of-stock product.
* Changed price.
* Invalid quantity.
* Correct order total.

## Order Tests

Test:

* Order creation.
* Order items.
* Price snapshot.
* Quantity.
* Total.
* Status transitions.
* Cancellation.
* Refund state when applicable.

## Authentication Tests

Test:

* Registration.
* Login.
* Logout.
* Invalid credentials.
* Protected pages.
* Customer permissions.
* Admin permissions.

## Payment Tests

Never use real payment transactions during automated tests.

Use sandbox/test mode.

Test:

* Successful payment.
* Failed payment.
* Cancelled payment.
* Invalid callback.
* Duplicate webhook.
* Invalid payment amount.
* Invalid order reference.

## Regression Testing

When fixing a bug:

1. Reproduce the bug.
2. Create a regression test.
3. Fix the implementation.
4. Run the regression test.
5. Run related tests.

## Test Quality

Tests should:

* Be deterministic.
* Be isolated.
* Have clear names.
* Test behavior rather than implementation details.
* Fail for meaningful reasons.

Avoid tests that simply mirror implementation code.

## Do Not Cheat

Never:

* Delete a failing test to make the suite pass.
* Remove assertions without justification.
* Skip tests without explanation.
* Mock the function being tested so heavily that nothing real is tested.
* Claim tests passed without executing them.

## Test Failure Workflow

When a test fails:

```text
Read failure
    ↓
Understand root cause
    ↓
Determine implementation/test/environment issue
    ↓
Fix root cause
    ↓
Run failed test
    ↓
Run related tests
```

## Completion

A feature is test-complete when:

* Appropriate tests exist.
* Relevant tests pass.
* Type checking passes when available.
* Lint passes when available.
* Build passes when relevant.
* No known regression remains.
