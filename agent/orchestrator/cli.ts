import path from 'node:path';

import {
    createContext
} from '../.agent/orchestrator/context.js';

import {
    createBasicPlan
} from '../.agent/orchestrator/planner.js';

import {
    createToolRegistry
} from '../.agent/orchestrator/tools/index.js';

import {
    CodingAgent
} from '../.agent/orchestrator/agent.js';

const workspace =
    process.cwd();

const task =
    process.argv
        .slice(2)
        .join(' ');

if (!task) {
    console.error(
        'Usage: npm run agent -- "your task"'
    );

    process.exit(1);
}

const plan =
    createBasicPlan(task);

console.log('\nTask:');
console.log(task);

console.log('\nSkills:');
console.log(
    plan.skills.join(', ') ||
    'core only'
);

const context =
    await createContext(
        workspace,
        task,
        plan.skills
    );

const tools =
    createToolRegistry(
        workspace
    );

console.log('\nAvailable tools:');

for (const tool of tools.list()) {
    console.log(
        `- ${tool.name}`
    );
}

/*
 * LLM implementation will be
 * connected here.
 */

console.log(
    '\nAgent infrastructure ready.'
);