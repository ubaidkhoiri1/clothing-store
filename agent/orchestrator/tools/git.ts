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

export function createGitTools(
    workspace: string
): ToolDefinition[] {
    async function runGit(
        args: string
    ) {
        return execAsync(
            `git ${args}`,
            {
                cwd: workspace,
                timeout: 30_000
            }
        );
    }

    return [
        {
            name: 'git_status',

            description:
                'Show the current git repository status.',

            inputSchema: {
                type: 'object',
                properties: {}
            },

            async execute() {
                const result =
                    await runGit('status --short');

                return {
                    toolCallId:
                        crypto.randomUUID(),
                    success: true,
                    output:
                        result.stdout
                };
            }
        },

        {
            name: 'git_diff',

            description:
                'Show current git changes.',

            inputSchema: {
                type: 'object',
                properties: {}
            },

            async execute() {
                const result =
                    await runGit('diff');

                return {
                    toolCallId:
                        crypto.randomUUID(),
                    success: true,
                    output:
                        result.stdout
                };
            }
        }
    ];
}