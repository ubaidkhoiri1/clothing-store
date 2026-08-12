import type { AgentContext } from './types.js';
import { loadRules } from './rule-loader.js';
import { loadSkills } from './skill-loader.js';

export async function createContext(
    workspace: string,
    task: string,
    skills: string[]
): Promise<AgentContext> {
    const rules = await loadRules(workspace);

    const loadedSkills = await loadSkills(
        workspace,
        skills
    );

    return {
        task,
        rules,
        skills: loadedSkills,
        messages: [],
        workingDirectory: workspace,
        iteration: 0,
        maxIterations: 30
    };
}