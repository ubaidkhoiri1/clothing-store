import {
    ToolRegistry
} from '../tool-registry.js';

import {
    createFilesystemTools
} from './filesystem.js';

import {
    createTerminalTool
} from './terminal.js';

import {
    createGitTools
} from './git.js';

export function createToolRegistry(
    workspace: string
) {
    const registry =
        new ToolRegistry();

    for (
        const tool of
        createFilesystemTools(
            workspace
        )
    ) {
        registry.register(tool);
    }

    registry.register(
        createTerminalTool(
            workspace
        )
    );

    for (
        const tool of
        createGitTools(
            workspace
        )
    ) {
        registry.register(tool);
    }

    return registry;
}