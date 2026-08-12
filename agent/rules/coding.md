```markdown id="61742"
# Coding Rules

## General Principles

Write code that is:

- Simple.
- Readable.
- Maintainable.
- Testable.
- Consistent with the existing project.
- Appropriate for the project's current scale.

Prefer clarity over cleverness.

Do not introduce unnecessary abstractions.

## Existing Code First

Before creating new code:

1. Search for similar functionality.
2. Identify existing patterns.
3. Reuse existing utilities and components where appropriate.
4. Follow existing naming conventions.

Do not create duplicate utilities or components when an equivalent already exists.

## TypeScript

Use TypeScript consistently.

Avoid:

```ts
any