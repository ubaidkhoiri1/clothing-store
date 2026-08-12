export type AgentRole =
    | 'system'
    | 'user'
    | 'assistant'
    | 'tool';

export interface AgentMessage {
    role: AgentRole;
    content: string;
    toolCall?: ToolCall;
    toolResult?: ToolResult;
}

export interface ToolCall {
    id: string;
    name: string;
    input: Record<string, unknown>;
}

export interface ToolResult {
    toolCallId: string;
    success: boolean;
    output: unknown;
    error?: string;
}

export interface ToolDefinition {
    name: string;
    description: string;

    inputSchema: {
        type: 'object';
        properties: Record<string, unknown>;
        required?: string[];
    };

    execute(input: Record<string, unknown>): Promise<ToolResult>;
}

export interface AgentContext {
    task: string;

    rules: string[];

    skills: string[];

    messages: AgentMessage[];

    workingDirectory: string;

    iteration: number;

    maxIterations: number;
}

export interface LLMResponse {
    content?: string;

    toolCalls?: ToolCall[];

    finished?: boolean;
}