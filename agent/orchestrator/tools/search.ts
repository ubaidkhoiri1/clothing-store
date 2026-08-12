import fs from 'node:fs/promises';
import path from 'node:path';

export interface SearchOptions {
    query: string;
    path?: string;
    extensions?: string[];
    maxResults?: number;
    caseSensitive?: boolean;
}

export interface SearchResult {
    file: string;
    line: number;
    content: string;
}

const DEFAULT_MAX_RESULTS = 50;

const IGNORED_DIRECTORIES = new Set([
    'node_modules',
    '.git',
    '.svelte-kit',
    '.vscode',
    'dist',
    'build',
    '.next',
    '.turbo'
]);

async function collectFiles(directory: string): Promise<string[]> {
    const files: string[] = [];

    const entries = await fs.readdir(directory, {
        withFileTypes: true
    });

    for (const entry of entries) {
        if (IGNORED_DIRECTORIES.has(entry.name)) {
            continue;
        }

        const fullPath = path.join(directory, entry.name);

        if (entry.isDirectory()) {
            files.push(...(await collectFiles(fullPath)));
            continue;
        }

        if (entry.isFile()) {
            files.push(fullPath);
        }
    }

    return files;
}

function matchesExtension(
    file: string,
    extensions?: string[]
): boolean {
    if (!extensions || extensions.length === 0) {
        return true;
    }

    const extension = path.extname(file).toLowerCase();

    return extensions.some((item) => {
        const normalized = item.startsWith('.') ? item : `.${item}`;

        return extension === normalized.toLowerCase();
    });
}

export async function search(
    options: SearchOptions
): Promise<SearchResult[]> {
    const {
        query,
        path: searchPath = process.cwd(),
        extensions,
        maxResults = DEFAULT_MAX_RESULTS,
        caseSensitive = false
    } = options;

    if (!query.trim()) {
        throw new Error('Search query cannot be empty');
    }

    const absolutePath = path.resolve(searchPath);

    const stat = await fs.stat(absolutePath);

    const files = stat.isDirectory()
        ? await collectFiles(absolutePath)
        : [absolutePath];

    const results: SearchResult[] = [];

    const searchQuery = caseSensitive
        ? query
        : query.toLowerCase();

    for (const file of files) {
        if (!matchesExtension(file, extensions)) {
            continue;
        }

        if (results.length >= maxResults) {
            break;
        }

        let content: string;

        try {
            content = await fs.readFile(file, 'utf8');
        } catch {
            // Skip binary/unreadable files.
            continue;
        }

        const lines = content.split(/\r?\n/);

        for (let index = 0; index < lines.length; index++) {
            if (results.length >= maxResults) {
                break;
            }

            const line = lines[index];

            const searchableLine = caseSensitive
                ? line
                : line.toLowerCase();

            if (searchableLine.includes(searchQuery)) {
                results.push({
                    file: path.relative(process.cwd(), file),
                    line: index + 1,
                    content: line.trim()
                });
            }
        }
    }

    return results;
}