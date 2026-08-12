# Git Tools

## Purpose

Provide safe Git operations for the AI coding agent.

Git tools manage:

* Repository state.
* Branches.
* Changes.
* Diffs.
* Commits.
* Pushes.

## Available Operations

### git_status

Return repository status.

Example:

```text
git_status()
```

Use before and after meaningful changes.

---

### git_diff

Return current changes.

Input:

```text
staged?: boolean
```

Use this before committing.

---

### git_log

Return recent commit history.

Input:

```text
limit?: number
```

Use this to understand repository conventions.

---

### git_branch

List branches.

Input:

```text
all?: boolean
```

---

### git_create_branch

Create a new branch.

Input:

```text
name: string
```

Prefer branch names such as:

```text
feature/product-catalog
feature/shopping-cart
fix/checkout-total
```

Do not create branches with ambiguous names.

---

### git_add

Stage specific files.

Input:

```text
files: string[]
```

Never automatically stage every file unless explicitly authorized.

Prefer explicit file lists.

---

### git_commit

Create a commit.

Input:

```text
message: string
```

Before committing:

1. Run `git_status`.
2. Run `git_diff`.
3. Verify staged files.
4. Run relevant tests.
5. Check for secrets.

Use conventional commit messages.

---

### git_push

Push a branch to the configured remote.

Input:

```text
remote?: string
branch?: string
```

Before pushing:

1. Verify branch.
2. Verify remote.
3. Verify tests.
4. Review diff.
5. Ensure no secrets.

Never force push automatically.

## Protected Branches

Treat these as protected unless explicitly configured otherwise:

```text
main
master
production
prod
```

Do not commit directly to them for feature work.

## Destructive Operations

Do not expose destructive Git operations as unrestricted tools.

Operations such as:

```text
reset --hard
clean -fd
force push
branch deletion
```

require explicit authorization.

## User Changes

If uncommitted user changes exist:

* Preserve them.
* Do not stage them automatically.
* Do not overwrite them.

## Commit Scope

A commit should contain one logical change.

Before commit:

```text
git_status
↓
git_diff
↓
tests
↓
git_add
↓
git_commit
```

## Push Policy

Push only after local verification.

Never report a push as successful unless the tool confirms success.

## Output

Git tools should return structured information such as:

```text
branch
status
changed_files
commit_hash
remote
push_status
```

## Safety

Git tools must prioritize preservation of user work over automation.
