# Search Tools

## Purpose

Provide efficient codebase search capabilities.

The agent should use search before creating new implementations.

## Available Operations

### search_code

Search for text, symbols, functions, components, types, or patterns.

Input:

```text
query: string
path?: string
file_pattern?: string
max_results?: number
```

Example:

```text
search_code({
  query: "ProductCard",
  path: "src"
})
```

Use this to find existing implementations.

---

### find_files

Find files matching a pattern.

Input:

```text
pattern: string
path?: string
```

Examples:

```text
find_files({
  pattern: "*.svelte",
  path: "src"
})
```

```text
find_files({
  pattern: "*test*",
  path: "src"
})
```

---

### search_symbol

Search for a programming symbol.

Input:

```text
symbol: string
path?: string
```

Use this for:

* Functions.
* Classes.
* Types.
* Interfaces.
* Components.
* Services.

## Search Strategy

Before creating new code:

1. Search for related functionality.
2. Search for existing components.
3. Search for existing utilities.
4. Search for existing types.
5. Search for existing database queries.
6. Search for existing tests.

Prefer reuse over duplication.

## Search Results

Return:

```text
file
line
matching content
```

Example:

```text
src/lib/components/ProductCard.svelte:12
export let product: Product;
```

Do not return entire files unless explicitly requested.

## Search Scope

Default search scope:

```text
src/
tests/
static/
package.json
configuration files
```

Do not search:

```text
node_modules/
.git/
build/
dist/
```

unless explicitly required.

## Secret Protection

Do not search secret values.

Avoid searching contents of:

```text
.env
.env.*
*.pem
*.key
credentials.*
```

## Performance

Prefer targeted searches.

Bad:

```text
Search the entire filesystem.
```

Good:

```text
Search src/lib for ProductService.
```

## Failure Handling

If no results are found:

Return:

```text
No matching files found.
```

Do not assume the requested functionality does not exist until the search scope is appropriate.

## Safety

Search tools must be read-only.

They must never modify files.
