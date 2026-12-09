import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const SKIP_DIRS = new Set(['node_modules', 'dist', 'dist-demo', 'coverage', 'playwright-report', 'test-results']);

/** Recursively collects files whose name ends with one of `extensions`. */
export function walkFiles(root, extensions) {
  const found = [];
  const visit = (dir) => {
    let entries;
    try {
      entries = readdirSync(dir);
    } catch {
      return;
    }
    for (const name of entries) {
      if (SKIP_DIRS.has(name) || name.startsWith('.')) continue;
      const full = join(dir, name);
      let stats;
      try {
        stats = statSync(full);
      } catch {
        continue;
      }
      if (stats.isDirectory()) visit(full);
      else if (extensions.some((ext) => name.endsWith(ext))) found.push(full);
    }
  };
  visit(root);
  return found;
}

export function readText(path) {
  return readFileSync(path, 'utf8');
}

export function normalizePath(path) {
  return String(path).replace(/\\/g, '/');
}

/** 1-based line number for a character index. */
export function lineOf(source, index) {
  return source.slice(0, index).split('\n').length;
}
