import type {
    AgentContext,
    LLMResponse
} from './types.js';

import {
    ToolRegistry
} from './tool-registry.js';

import {
    runTool
} from './tool-runner.js';

export interface LLMClient {
    generate(input: {
        system: string;
        messages: AgentContext['messages'];
        tools: unknown[];
    }): Promise<LLMResponse>;
}

export class CodingAgent {
    constructor(
        private readonly llm: LLMClient,
        private readonly tools: ToolRegistry
    ) { }

    async run(
        context: AgentContext
    ) {
        const system = this.buildSystemPrompt(
            context
        );

        context.messages.push({
            role: 'user',
            content: context.task
        });

        for (
            context.iteration = 0;
            context.iteration <
            context.maxIterations;
            context.iteration++
        ) {
            const response =
                await this.llm.generate({
                    system,
                    messages:
                        context.messages,
                    tools: this.tools
                        .list()
                        .map((tool) => ({
                            name: tool.name,
                            description:
                                tool.description,
                            inputSchema:
                                tool.inputSchema
                        }))
                });

            if (
                response.content
            ) {
                context.messages.push({
                    role: 'assistant',
                    content:
                        response.content
                });
            }

            if (
                !response.toolCalls?.length
            ) {
                return response;
            }

            for (
                const toolCall of
                response.toolCalls
            ) {
                const result =
                    await runTool(
                        this.tools,
                        toolCall
                    );

                context.messages.push({
                    role: 'tool',
                    content:
                        JSON.stringify(
                            result
                        ),
                    toolResult:
                        result
                });
            }
        }

        throw new Error(
            'Agent reached maximum iterations.'
        );
    }

    private buildSystemPrompt(
        context: AgentContext
    ) {
        return `
You are an autonomous senior software engineering agent.

Your task is to modify the repository safely
and completely.

## Mandatory Rules

${context.rules.join('\n\n')}

## Relevant Skills

${context.skills.join('\n\n')}

## Working Directory

${context.workingDirectory}

## Execution Rules

1. Inspect before modifying.
2. Search for existing implementations.
3. Reuse existing code when possible.
4. Never expose secrets.
5. Never perform destructive operations without authorization.
6. Run appropriate tests after implementation.
7. Review the final diff.
8. Never claim a command succeeded unless the tool returned success.

You have access to tools.

Use tools to inspect and modify the repository.

Do not merely describe code that should be written.

Actually perform the work using the available tools.

When the task is complete, provide a concise summary.
`;
    }
}