# Svelte / SvelteKit Skill

## Purpose

Use this skill when creating, modifying, debugging, or reviewing Svelte or SvelteKit code.

The application is an e-commerce web application built with SvelteKit and TypeScript.

## Before Implementation

Before modifying Svelte code:

1. Inspect the current SvelteKit version.
2. Inspect `package.json`.
3. Inspect `svelte.config.js` or the current SvelteKit configuration.
4. Inspect existing routes.
5. Inspect existing components.
6. Search for reusable components and utilities.
7. Follow the project's existing Svelte conventions.

Do not assume APIs or syntax from a different Svelte version.

## Svelte Version

Always follow the Svelte version installed in the repository.

Prefer the current project conventions over generic examples.

Do not introduce deprecated APIs when the project uses newer Svelte APIs.

## Components

Create small, focused components.

A component should have one primary responsibility.

Examples:

```text
ProductCard.svelte
ProductGrid.svelte
ProductFilter.svelte
CartItem.svelte
CheckoutForm.svelte
```

Avoid creating components that contain unrelated responsibilities.

## Reusability

Before creating a new component:

1. Search existing components.
2. Check whether an existing component can be extended.
3. Reuse existing UI patterns where appropriate.

Do not duplicate components with nearly identical behavior.

## Routing

Follow SvelteKit routing conventions.

Use:

```text
src/routes/
```

for application routes.

Example:

```text
/products
/products/[slug]
/cart
/checkout
/account
/orders
/admin
```

Use dynamic routes when appropriate.

Do not create custom routing systems unless explicitly required.

## Server and Client

Keep sensitive operations server-side.

Server-side operations include:

* Database queries.
* Authentication.
* Authorization.
* Payment processing.
* Payment verification.
* Secret API calls.
* Order creation.
* Stock updates.

Never expose server-only credentials to client code.

## Data Loading

Use SvelteKit's established data-loading mechanisms.

Prefer server-side loading for data that should not be exposed unnecessarily.

Avoid unnecessary client-side requests when server-side loading is more appropriate.

## Forms

Use the project's established SvelteKit form/action patterns.

Validate all important input server-side.

Client-side validation improves UX but must never replace server-side validation.

## State

Keep state as local as possible.

Use shared state only when multiple parts of the application genuinely need the same state.

Examples of shared state:

* Authenticated user.
* Cart.
* Global UI state.

Do not introduce global state for simple local component behavior.

## E-commerce UI

Product-related UI should support:

* Product image.
* Product name.
* Price.
* Discount when applicable.
* Color.
* Size.
* Stock state.
* Quantity.

For products with variants, do not treat the product as a single stock unit.

The selected variant determines availability.

## Accessibility

Use semantic HTML.

Examples:

```html
<button>
<a>
<form>
<label>
<nav>
<main>
<section>
```

Do not use clickable `<div>` elements when a semantic interactive element is appropriate.

Interactive elements must be keyboard accessible.

Images should have meaningful `alt` text when they convey information.

Decorative images may use appropriate empty alt text.

## Responsive Design

The storefront must support:

* Mobile.
* Tablet.
* Desktop.

Do not assume a desktop-only layout.

Check important interfaces at different viewport sizes.

## Performance

Avoid:

* Unnecessary client-side JavaScript.
* Large unnecessary payloads.
* Repeated requests.
* Unoptimized images.
* Rendering large datasets unnecessarily.

Use appropriate SvelteKit rendering and loading strategies.

## Error States

Every important user-facing operation should consider:

* Loading state.
* Empty state.
* Error state.
* Success state.

Example:

```text
Products loading...
No products found.
Unable to load products.
Products loaded.
```

## SEO

For public storefront pages, consider:

* Page title.
* Meta description.
* Canonical URL where appropriate.
* Product metadata.
* Semantic HTML.

Product detail pages should have meaningful SEO metadata.

## Verification

After Svelte changes:

1. Run the project's type/check command.
2. Run lint.
3. Run relevant tests.
4. Run build when appropriate.
5. Review the final diff.

Never claim Svelte implementation is complete without verification.
