# GitHub Tools

## Purpose

Provide controlled access to GitHub repository operations.

GitHub tools are used for:

* Repository information.
* Issues.
* Pull Requests.
* Branch information.
* PR reviews.
* CI status.

## Available Operations

### get_repository

Retrieve repository metadata.

Input:

```text
owner: string
repository: string
```

Return:

```text
name
owner
default_branch
visibility
url
```

Never assume the repository owner or name.

---

### list_issues

List repository issues.

Input:

```text
state?: open | closed | all
labels?: string[]
limit?: number
```

Use this to understand existing tasks.

---

### get_issue

Retrieve a specific issue.

Input:

```text
issue_number: number
```

Return:

```text
title
description
labels
comments
status
```

Read the complete issue before implementing it.

---

### create_branch

Create a remote branch when required by the workflow.

Input:

```text
branch: string
base_branch: string
```

Verify that the base branch exists.

---

### create_pull_request

Create a Pull Request.

Input:

```text
title: string
body: string
head: string
base: string
```

Before creating:

1. Verify the branch.
2. Verify the target branch.
3. Verify tests.
4. Review changes.
5. Confirm there are actual changes.

Never create an empty Pull Request unless explicitly requested.

---

### get_pull_request

Retrieve Pull Request information.

Input:

```text
pull_request_number: number
```

Return:

```text
title
description
state
source_branch
target_branch
checks
reviews
comments
```

---

### list_pull_requests

List repository Pull Requests.

Input:

```text
state?: open | closed | all
limit?: number
```

---

### get_ci_status

Retrieve CI/check status for a branch or Pull Request.

Input:

```text
branch?: string
pull_request_number?: number
```

Return:

```text
status
checks
failed_checks
```

## Pull Request Workflow

Recommended workflow:

```text
Issue
 ↓
Analyze
 ↓
Create branch
 ↓
Implement
 ↓
Test
 ↓
Commit
 ↓
Push
 ↓
Create Pull Request
 ↓
CI
 ↓
Review
 ↓
Fix if needed
```

## Issue Scope

When implementing an issue:

* Follow the acceptance criteria.
* Do not implement unrelated features.
* Do not change requirements silently.

If requirements are ambiguous, request clarification.

## Pull Request Description

Use:

```text
## Summary

Brief description.

## Changes

List of important changes.

## Testing

Checks and tests performed.

## Notes

Important considerations.
```

## CI

After creating or updating a Pull Request:

1. Check CI status when available.
2. Identify failed checks.
3. Inspect the failure.
4. Fix relevant code.
5. Push the fix.
6. Check CI again.

Do not declare a Pull Request ready while required checks are failing.

## Reviews

When reviewing a Pull Request:

Prioritize:

1. Security.
2. Correctness.
3. Data integrity.
4. Business logic.
5. Regression risk.
6. Tests.
7. Performance.
8. Maintainability.

Do not block a Pull Request for subjective stylistic preferences unless they violate project conventions.

## Permissions

GitHub operations must follow least privilege.

The agent must not modify:

* Repository settings.
* Branch protection.
* Secrets.
* Organization settings.
* Production deployment configuration.

unless explicitly authorized.

## Secrets

Never expose GitHub tokens.

Never place GitHub tokens into source code, logs, commits, or Pull Requests.

## Confirmation

Never claim that an Issue, Branch, Commit, Pull Request, or CI operation succeeded unless the GitHub tool returned successful confirmation.
