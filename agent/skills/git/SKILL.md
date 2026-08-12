# Git Skill

## Purpose

Use this skill when managing source control, branches, commits, diffs, and repository state.

Git operations must protect user work.

## Before Work

Always inspect:

```bash
git status
git branch --show-current
git remote -v
```

Understand:

* Current branch.
* Working tree state.
* Remote repository.
* Existing user changes.

## Preserve User Changes

If the working tree contains changes that were not created by the agent:

* Do not delete them.
* Do not reset them.
* Do not overwrite them.
* Do not include them in a commit unless explicitly requested.

## Branch Strategy

Prefer feature branches.

Examples:

```text
feature/product-catalog
feature/cart
feature/checkout
fix/stock-calculation
fix/payment-webhook
```

Do not work directly on `main` unless explicitly instructed.

## Branch Creation

Before creating a branch:

1. Check current branch.
2. Check working tree.
3. Ensure the branch name clearly represents the task.

## Commits

Create focused commits.

Use conventional commit messages:

```text
feat: add product catalog
feat: add shopping cart
fix: prevent overselling product variants
test: add checkout tests
refactor: simplify product service
chore: update project configuration
```

One logical change per commit.

## Commit Verification

Before committing:

```bash
git status
git diff
```

Verify:

* Intended files only.
* No secrets.
* No temporary files.
* No build artifacts.
* No unrelated changes.

## Diff Review

The diff is the source of truth.

Review:

```bash
git diff
```

before finalizing meaningful work.

## Safe Operations

Normal operations include:

```bash
git status
git diff
git log
git branch
git checkout
git switch
git add
git commit
git fetch
git pull
git push
```

## Dangerous Operations

Never execute destructive operations without explicit authorization:

```bash
git reset --hard
git clean -fd
git restore .
git checkout -- .
git push --force
git branch -D
```

If destructive action is required, explain the consequence and request approval.

## Push

Before pushing:

1. Verify branch.
2. Verify remote.
3. Review diff.
4. Run relevant tests.
5. Ensure no secrets are included.

Never force push unless explicitly authorized.

## Commit and PR Separation

A commit records code changes.

A Pull Request proposes those changes for review.

Do not assume creating a commit means the work is merged.

## Completion Report

When Git work is complete, report:

```text
Branch:
Commit:
Files changed:
Tests:
Push status:
Pull Request:
```

Only report information confirmed by actual Git/GitHub operations.
