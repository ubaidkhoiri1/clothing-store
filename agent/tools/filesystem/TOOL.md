# Filesystem Tools

## Purpose

Provide the AI coding agent with safe access to files inside the authorized workspace.

The filesystem tool is responsible for reading, creating, modifying, moving, and deleting project files.

## Available Operations

### list_files

List files and directories inside the authorized workspace.

Input:

```text
path: string
recursive: boolean
```

Example:

```text
list_files({
  path: "src",
  recursive: true
})
```

Use this when the agent needs to understand project structure.

Do not expose files outside the authorized workspace.

---

### read_file

Read the contents of a file.

Input:

```text
path: string
```

Example:

```text
read_file({
  path: "package.json"
})
```

Use this before modifying an existing file.

Do not read sensitive files unless explicitly required.

Sensitive files include:

```text
.env
.env.*
*.pem
*.key
credentials.*
```

Never expose secret values to the LLM unnecessarily.

---

### write_file

Create a new file or completely replace an existing file.

Input:

```text
path: string
content: string
```

Use `write_file` primarily when creating new files.

When modifying an existing file, prefer `edit_file` to minimize accidental changes.

Before replacing an existing file, verify that replacement is actually intended.

---

### edit_file

Modify a specific portion of an existing file.

Input:

```text
path: string
old_content: string
new_content: string
```

The tool must verify that `old_content` exists before modifying the file.

If the expected content cannot be found exactly:

* Do not guess.
* Do not overwrite the entire file.
* Return an error.
* Ask the agent to re-read the file.

This prevents accidental modifications based on stale information.

---

### delete_file

Delete a file inside the authorized workspace.

Input:

```text
path: string
```

Deletion is a destructive operation.

The tool must require explicit agent authorization for deletion.

Before deletion:

1. Verify the file exists.
2. Verify the path.
3. Verify the file is not protected.
4. Return the deleted path.

Never allow deletion outside the authorized workspace.

---

### move_file

Move or rename a file.

Input:

```text
source: string
destination: string
```

Before moving:

1. Verify source exists.
2. Verify destination is valid.
3. Check whether destination already exists.
4. Prevent accidental overwrite.

## Path Security

All paths must be resolved relative to the authorized workspace.

Reject:

```text
../../
../../../
/etc/
C:\Windows\
```

Reject symbolic links that escape the authorized workspace.

## Protected Files

The following files require additional protection:

```text
.env
.env.*
.git/config
*.pem
*.key
credentials.*
```

Do not modify protected files unless explicitly authorized.

## Git Directory

Do not directly modify `.git/` internal files.

Use Git tools instead.

## Large Files

Do not load extremely large files into the model unnecessarily.

Prefer:

* Search.
* Partial reads.
* Targeted reads.

## Verification

After writing or editing a file:

1. Confirm the operation succeeded.
2. Confirm the file exists.
3. Return a concise result.
4. Do not return unnecessary full file contents.

## Safety

Filesystem tools must never:

* Access files outside the workspace.
* Delete the workspace.
* Modify `.git` internals.
* Expose secrets unnecessarily.
* Silently overwrite files.
