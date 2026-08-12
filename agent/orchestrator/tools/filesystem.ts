import {
    readFile,
    writeFile,
    readdir,
    mkdir
} from 'node:fs/promises';

import path from 'node:path';

import type {
    ToolDefinition,
    ToolResult
} from '../types.js';

function safePath(
    workspace: string,
    target: string
) {
    const resolved = path.resolve(
        workspace,
        target
    );

    if (
        resolved !== workspace &&
        !resolved.startsWith(
            workspace + path.sep
        )
    ) {
        throw new Error(
            'Path is outside workspace'
        );
    }

    return resolved;
}

export function createFilesystemTools(
    workspace: string
): ToolDefinition[] {
    return [
        {
            name: 'read_file',

            description:
                'Read a text file inside the project workspace.',

            inputSchema: {
                type: 'object',
                properties: {
                    path: {
                        type: 'string'
                    }
                },
                required: ['path']
            },

            async execute(
                input
            ): Promise<ToolResult> {
                const filePath = safePath(
                    workspace,
                    String(input.path)
                );

                const content =
                    await readFile(
                        filePath,
                        'utf8'
                    );

                return {
                    toolCallId: crypto.randomUUID(),
                    success: true,
                    output: content
                };
            }
        },

        {
            name: 'write_file',

            description:
                'Create or replace a file inside the workspace.',

            inputSchema: {
                type: 'object',
                properties: {
                    path: {
                        type: 'string'
                    },
                    content: {
                        type: 'string'
                    }
                },
                required: [
                    'path',
                    'content'
                ]
            },

            async execute(
                input
            ): Promise<ToolResult> {
                const filePath = safePath(
                    workspace,
                    String(input.path)
                );

                await mkdir(
                    path.dirname(filePath),
                    {
                        recursive: true
                    }
                );

                await writeFile(
                    filePath,
                    String(input.content),
                    'utf8'
                );

                return {
                    toolCallId: crypto.randomUUID(),
                    success: true,
                    output: `File written: ${input.path}`
                };
            }
        },

        {
            name: 'list_files',

            description:
                'List files and directories inside the workspace.',

            inputSchema: {
                type: 'object',
                properties: {
                    path: {
                        type: 'string'
                    }
                },
                required: ['path']
            },

            async execute(
                input
            ): Promise<ToolResult> {
                const target = safePath(
                    workspace,
                    String(input.path || '.')
                );

                const files =
                    await readdir(target, {
                        withFileTypes: true
                    });

                return {
                    toolCallId: crypto.randomUUID(),
                    success: true,
                    output: files.map(
                        (file) => ({
                            name: file.name,
                            type: file.isDirectory()
                                ? 'directory'
                                : 'file'
                        })
                    )
                };
            }
        }
    ];
}