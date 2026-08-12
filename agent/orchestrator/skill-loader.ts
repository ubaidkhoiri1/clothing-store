import { readFile } from 'node:fs/promises';
import path from 'node:path';

const skillMap: Record<string, string> = {
    svelte: '.agent/skills/svelte/SKILL.md',
    database: '.agent/skills/database/SKILL.md',
    ecommerce: '.agent/skills/ecommerce/SKILL.md',
    testing: '.agent/skills/testing/SKILL.md',
    git: '.agent/skills/git/SKILL.md',
    github: '.agent/skills/github/SKILL.md'
};

export async function loadSkills(
    workspace: string,
    skills: string[]
): Promise<string[]> {
    const result: string[] = [];

    for (const skill of skills) {
        const relativePath = skillMap[skill];

        if (!relativePath) {
            continue;
        }

        const filePath = path.join(
            workspace,
            relativePath
        );

        const content = await readFile(
            filePath,
            'utf8'
        );

        result.push(
            `# SKILL: ${skill}\n\n${content}`
        );
    }

    return result;
}