export interface TaskPlan {
    summary: string;

    skills: string[];

    steps: string[];
}

export function createBasicPlan(
    task: string
): TaskPlan {
    const normalized =
        task.toLowerCase();

    const skills = new Set<string>();

    if (
        normalized.includes('svelte') ||
        normalized.includes('component') ||
        normalized.includes('page') ||
        normalized.includes('ui') ||
        normalized.includes('frontend')
    ) {
        skills.add('svelte');
    }

    if (
        normalized.includes('database') ||
        normalized.includes('schema') ||
        normalized.includes('migration') ||
        normalized.includes('sql')
    ) {
        skills.add('database');
    }

    if (
        normalized.includes('product') ||
        normalized.includes('cart') ||
        normalized.includes('checkout') ||
        normalized.includes('order') ||
        normalized.includes('payment') ||
        normalized.includes('stock')
    ) {
        skills.add('ecommerce');
    }

    if (
        normalized.includes('test') ||
        normalized.includes('bug') ||
        normalized.includes('fix')
    ) {
        skills.add('testing');
    }

    return {
        summary: task,
        skills: [...skills],
        steps: [
            'Inspect repository',
            'Understand existing implementation',
            'Implement requested functionality',
            'Run verification',
            'Review changes'
        ]
    };
}