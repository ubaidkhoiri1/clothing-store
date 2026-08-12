import {
    exec
} from 'node:child_process';

import {
    promisify
} from 'node:util';

import type {
    ToolDefinition
} from '../types.js';

const execAsync = promisify(exec);

const dangerousPatterns = [
    'rm -rf',
    'git reset --hard',
    'git clean -fd',
    'git push --force',
    'DROP DATABASE',
    'DROP TABLE',
    'TRUNCATE'
];

export function createTerminalTool(
    workspace: string
): ToolDefinition {
    return {
        name: 'run_command',

        description:
            'Run a development command inside the project workspace.',

        inputSchema: {
            type: 'object',

            properties: {
                command: {
                    type: 'string'
                }
            },

            required: ['command']
        },

        async execute(input) {
            const command = String(
                input.command
            );

            const dangerous =
                dangerousPatterns.some(
                    (pattern) =>
                        command
                            .toLowerCase()
                            .includes(
                                pattern.toLowerCase()
                            )
                );

            if (dangerous) {
                return {
                    toolCallId:
                        crypto.randomUUID(),
                    success: false,
                    output: null,
                    error:
                        'Destructive command requires explicit authorization.'
                };
            }

            try {
                const result =
                    await execAsync(
                        command,
                        {
                            cwd: workspace,
                            timeout: 120_000,
                            maxBuffer:
                                10 * 1024 * 1024
                        }
                    );

                return {
                    toolCallId:
                        crypto.randomUUID(),
                    success: true,
                    output: {
                        stdout: result.stdout,
                        stderr: result.stderr
                    }
                };
            } catch (error) {
                const e = error as {
                    stdout?: string;
                    stderr?: string;
                    message?: string;
                };

                return {
                    toolCallId:
                        crypto.randomUUID(),
                    success: false,
                    output: {
                        stdout: e.stdout,
                        stderr: e.stderr
                    },
                    error:
                        e.message ??
                        'Command failed'
                };
            }
        }
    };
}