// Fails on handlers that do nothing: empty body, null/undefined, or TODO/FIXME.
// Pure helpers are exported for unit testing on synthetic sources.
import { lineOf, normalizePath, readText, walkFiles } from './lib/walk.js';

export const SCAN_EXTENSIONS = ['.ts', '.tsx', '.js', '.jsx'];

const HANDLER_START = /on(?:Click|Press|Submit)\s*=\s*\{/g;
const EMPTY_HANDLER = /^\s*\(\s*\)\s*=>\s*(?:\{\s*\}|null|undefined|void\s+0)\s*$/;
const NULLISH_HANDLER = /^\s*(?:undefined|null)\s*$/;
const TODO_HANDLER = /\b(?:TODO|FIXME)\b/;

function extractHandlerBody(source, openBraceIndex) {
  let depth = 0;
  for (let i = openBraceIndex; i < source.length; i += 1) {
    const char = source[i];
    if (char === '{') depth += 1;
    else if (char === '}') {
      depth -= 1;
      if (depth === 0) return source.slice(openBraceIndex + 1, i);
    }
  }
  return null;
}

export function findDeadButtons(file) {
  const violations = [];
  HANDLER_START.lastIndex = 0;
  let match = HANDLER_START.exec(file.source);
  while (match !== null) {
    const openBraceIndex = match.index + match[0].length - 1;
    const body = extractHandlerBody(file.source, openBraceIndex);
    if (body !== null) {
      let reason = null;
      if (EMPTY_HANDLER.test(body)) reason = 'empty-handler';
      else if (NULLISH_HANDLER.test(body)) reason = 'nullish-handler';
      else if (TODO_HANDLER.test(body)) reason = 'todo-handler';
      if (reason !== null) {
        violations.push({
          file: normalizePath(file.path),
          line: lineOf(file.source, match.index),
          reason,
          text: file.source
            .slice(match.index, match.index + 120)
            .replace(/\s+/g, ' ')
            .slice(0, 120),
        });
      }
    }
    match = HANDLER_START.exec(file.source);
  }
  return violations;
}

export function checkFiles(files) {
  return files.flatMap((file) => findDeadButtons(file));
}

function main() {
  const files = [];
  // Synthetic dead handlers live in the unit tests; scanning them would make
  // the guard fail on its own fixtures. Production sources only.
  for (const path of walkFiles('src', SCAN_EXTENSIONS)) {
    files.push({ path, source: readText(path) });
  }
  const violations = checkFiles(files);
  if (violations.length > 0) {
    for (const v of violations) {
      console.error(`[dead-buttons] ${v.file}:${v.line} ${v.reason} -> ${v.text}`);
    }
    console.error(
      `[dead-buttons] ${violations.length} violation(s). Every control must act.`,
    );
    process.exitCode = 1;
    return;
  }
  console.log(`[dead-buttons] OK - ${files.length} file(s) checked.`);
}

if (normalizePath(process.argv[1] ?? '').endsWith('scripts/check-dead-buttons.js')) {
  main();
}
