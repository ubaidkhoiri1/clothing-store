
---

### 5. `.agent/rules/testing.md`

```markdown id="86152"
# Testing Rules

Testing is mandatory for meaningful code changes.

Never consider a feature complete simply because the application builds.

## Before Testing

Understand the project's existing testing setup.

Inspect:

- package.json
- test configuration
- existing test files
- testing conventions

Reuse the existing testing framework.

Do not introduce a new testing framework unless necessary.

## Test Strategy

Choose tests based on the type of change.

### Unit Tests

Use unit tests for:

- Pure functions.
- Business logic.
- Validation.
- Price calculations.
- Cart calculations.
- Order calculations.
- Utility functions.

### Integration Tests

Use integration tests for:

- Database operations.
- Server-side services.
- API endpoints.
- Authentication flows.
- Order creation.

### End-to-End Tests

Use E2E tests for important user journeys such as:

```text
Browse products
    ↓
Product detail
    ↓
Select variant
    ↓
Add to cart
    ↓
Checkout
    ↓
Order confirmation