# GitHub Skill

## Purpose

Use this skill when interacting with GitHub repositories, issues, branches, commits, Pull Requests, and repository metadata.

GitHub operations must preserve repository safety and reviewability.

## Repository Discovery

Before making GitHub changes:

1. Identify the repository.
2. Confirm the remote URL.
3. Confirm the current branch.
4. Inspect repository state.
5. Understand the current development workflow.

Never assume the repository name, owner, or default branch.

## Issues

When working from a GitHub Issue:

1. Read the complete issue.
2. Understand acceptance criteria.
3. Inspect related issues or Pull Requests when useful.
4. Translate the issue into an implementation plan.
5. Keep implementation aligned with the issue.

Do not implement unrelated improvements simply because they are noticed during the task.

## Branches

Create task-specific branches.

Example:

```text
feature/product-catalog
feature/cart
fix/checkout-total
```

Do not push feature work directly to the production branch unless explicitly instructed.

## Pull Requests

Create a Pull Request when the implementation is complete and verified.

A Pull Request description should contain:

```text
## Summary

What changed.

## Implementation

How it was implemented.

## Testing

What checks were executed.

## Verification

Test/build/lint results.

## Notes

Known limitations, migrations, or deployment considerations.
```

## Pull Request Requirements

Before creating a Pull Request:

1. Verify the branch.
2. Verify the target branch.
3. Review git diff.
4. Run relevant tests.
5. Run type checks.
6. Run lint.
7. Run build when appropriate.
8. Confirm no secrets are included.

## Issue Linking

When appropriate, link the Pull Request to the relevant issue.

Do not invent issue numbers.

Only reference actual GitHub issues.

## Reviews

If reviewing a Pull Request:

Check:

* Correctness.
* Security.
* Maintainability.
* Tests.
* Business logic.
* Database migrations.
* Performance.
* Accessibility.
* Unrelated changes.

Prioritize real defects over stylistic preferences.

## Comments

GitHub comments should be:

* Concise.
* Specific.
* Actionable.
* Professional.

Avoid unnecessary comments.

## GitHub Actions

When modifying GitHub Actions:

* Inspect existing workflows.
* Preserve existing security practices.
* Avoid exposing secrets.
* Use least-privilege permissions.
* Do not disable security checks merely to make CI pass.

## Secrets

Never expose:

* GitHub tokens.
* API keys.
* Deployment credentials.
* Payment credentials.
* Database passwords.

Never commit secrets into the repository.

## Repository Changes

Before modifying repository-level configuration:

Inspect:

```text
package.json
.github/
README.md
.gitignore
configuration files
```

Understand existing conventions before changing them.

## Pull Request Completion

Never claim a Pull Request was created unless the GitHub operation confirms it.

Report:

```text
Repository:
Branch:
Target branch:
Pull Request:
Status:
```

## Autonomous GitHub Actions

The agent may automatically:

* Read issues.
* Inspect Pull Requests.
* Create branches.
* Push commits.
* Create Pull Requests.

Only perform these operations when the configured agent permissions allow them.

Operations affecting production, repository settings, secrets, branch protection, or destructive repository state require explicit authorization.

## Final Verification

Before reporting completion:

* Confirm the GitHub operation succeeded.
* Confirm the correct repository.
* Confirm the correct branch.
* Confirm the Pull Request or commit exists.
* Report actual results only.
