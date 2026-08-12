import type {
    ToolDefinition
} from './types.js';

export class ToolRegistry {
    private tools = new Map<
        string,
        ToolDefinition
    >();

    register(tool: ToolDefinition) {
        this.tools.set(tool.name, tool);
    }

    get(name: string) {
        return this.tools.get(name);
    }

    list(): ToolDefinition[] {
        return [...this.tools.values()];
    }
}