# Terminal Tool

## Purpose

Allow the AI coding agent to execute development commands inside an isolated project workspace.

The terminal is used for:

* Installing dependencies when authorized.
* Running development checks.
* Running tests.
* Running builds.
* Running linters.
* Running type checks.
* Inspecting project state.

## Working Directory

Every command must execute inside the authorized project workspace.

Never execute commands from arbitrary directories.

## Allowed Development Commands

Typical allowed commands include:

```text
npm
npx
pnpm
yarn
node
git
```

Only use package managers configured by the project.

Inspect `package.json` before deciding which commands to run.

## Common Commands

Examples:

```bash
npm run check
npm run lint
npm test
npm run build
```

Do not assume these scripts exist.

Inspect `package.json` first.

## Command Execution

Input:

```text
command: string
cwd?: string
timeout?: number
```

The tool should return:

```text
exit_code
stdout
stderr
duration
```

Example:

```text
{
  exit_code: 0,
  stdout: "...",
  stderr: "",
  duration: 3.2
}
```

## Timeout

Every command must have a timeout.

Prevent indefinitely running commands.

Recommended default:

```text
120 seconds
```

Long-running commands require explicit handling.

## Dangerous Commands

The tool must reject or require explicit approval for destructive commands such as:

```bash
rm -rf
git reset --hard
git clean -fd
git push --force
DROP DATABASE
DROP TABLE
TRUNCATE
```

Also reject commands attempting to access the host system outside the workspace.

## Network Access

Do not assume network access is available.

Network-dependent commands require authorization according to the execution environment.

Examples:

```bash
npm install
npm publish
curl
wget
```

Do not download or execute arbitrary remote scripts.

## Secrets

Never print environment variables containing secrets.

Do not execute commands intended to dump secrets.

Avoid commands such as:

```bash
env
printenv
cat .env
```

unless explicitly required and protected.

## Dependency Installation

Before installing a dependency:

1. Check whether the functionality already exists.
2. Check `package.json`.
3. Determine whether the dependency is actually necessary.
4. Prefer the project's existing package manager.

Do not install packages merely to solve trivial problems.

## Database Commands

Database commands must follow the database skill and security rules.

Never execute destructive production database operations automatically.

## Command Output

Return enough output for the agent to diagnose the result.

If output is extremely large:

* Truncate it.
* Preserve the error.
* Preserve the final relevant lines.
* Provide exit code.

## Failure Handling

If a command fails:

1. Return the exit code.
2. Return relevant stderr.
3. Return relevant stdout.
4. Do not hide the failure.

The agent decides whether to retry or modify the implementation.

## Safety Principle

The terminal tool is powerful.

Default policy:

```text
Read-only → automatic
Development commands → automatic
File modification commands → restricted
Destructive commands → approval required
Production commands → approval required
```
