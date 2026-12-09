// Fails on handlers that do nothing: empty body, null/undefined, or TODO/FIXME.
// Pure helpers are exported for unit testing on synthetic sources.
import { lineOf, normalizePath, readText, walkFiles } from './lib/walk.js';

export const SCAN_EXTENSIONS = ['.ts', '.tsx', '.js', '.jsx'];

const EMPTY_HANDLER =
  /on(?:Click|Press|Submit)\s*=\s*\{\s*\(\s*\)\s*=>\s*(?:\{\s*\}|null|undefined|void\s+0)\s*\}/g;

const NULLISH_HANDLER = /on(?:Click|Press|Submit)\s*=\s*\{\s*(?:undefined|null)\s*\}/g;

const TODO_HANDLER = /on(?:Click|Press|Submit)\s*=\s*\{[^{}]*\b(?:TODO|FIXME)\b[^{}]*\}/g;

const PATTERNS = [
  { re: EMPTY_HANDLER, reason: 'empty-handler' },
  { re: NULLISH_HANDLER, reason: 'nullish-handler' },
  { re: TODO_HANDLER, reason: 'todo-handler' },
];

export function findDeadButtons(file) {
  const violations = [];
  for (const { re, reason } of PATTERNS) {
    re.lastIndex = 0;
    let match = re.exec(file.source);
    while (match !== null) {
      violations.push({
        file: normalizePath(file.path),
        line: lineOf(file.source, match.index),
        reason,
        text: match[0].replace(/\s+/g, ' ').slice(0, 120),
      });
      match = re.exec(file.source);
    }
  }
  return violations;
}

export function checkFiles(files) {
  return files.flatMap((file) => findDeadButtons(file));
}

function main() {
  const files = [];
  for (const root of ['src', 'tests']) {
    for (const path of walkFiles(root, SCAN_EXTENSIONS)) {
      files.push({ path, source: readText(path) });
    }
  }
  const violations = checkFiles(files);
  if (violations.length > 0) {
    for (const v of violations) {
      console.error(`[dead-buttons] ${v.file}:${v.line} ${v.reason} -> ${v.text}`);
    }
    console.error(`[dead-buttons] ${violations.length} violation(s). Every control must act.`);
    process.exitCode = 1;
    return;
  }
  console.log(`[dead-buttons] OK - ${files.length} file(s) checked.`);
}

if (normalizePath(process.argv[1] ?? '').endsWith('scripts/check-dead-buttons.js')) main();
