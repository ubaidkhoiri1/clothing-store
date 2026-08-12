import type {
    ToolCall,
    ToolResult
} from './types.js';

import type {
    ToolRegistry
} from './tool-registry.js';

export async function runTool(
    registry: ToolRegistry,
    call: ToolCall
): Promise<ToolResult> {
    const tool = registry.get(call.name);

    if (!tool) {
        return {
            toolCallId: call.id,
            success: false,
            output: null,
            error: `Unknown tool: ${call.name}`
        };
    }

    try {
        return await tool.execute(
            call.input
        );
    } catch (error) {
        return {
            toolCallId: call.id,
            success: false,
            output: null,
            error:
                error instanceof Error
                    ? error.message
                    : String(error)
        };
    }
}