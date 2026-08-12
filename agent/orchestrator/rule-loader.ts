import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

export async function loadRules(
    workspace: string
): Promise<string[]> {
    const rulesDirectory = path.join(
        workspace,
        '.agent',
        'rules'
    );

    const files = await readdir(rulesDirectory);

    const markdownFiles = files.filter(
        (file) => file.endsWith('.md')
    );

    const rules: string[] = [];

    for (const file of markdownFiles) {
        const filePath = path.join(rulesDirectory, file);

        const content = await readFile(filePath, 'utf8');

        rules.push(
            `# RULE: ${file}\n\n${content}`
        );
    }

    return rules;
}