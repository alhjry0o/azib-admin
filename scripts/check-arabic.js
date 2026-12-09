// Fails when Arabic characters appear outside the i18n resource files.
// Escape hatch: `// i18n-allow-arabic` on the SAME line (Mobile convention).
// Pure helpers are exported so this guard is unit-tested on synthetic sources.
import { lineOf, normalizePath, readText, walkFiles } from './lib/walk.js';

const ARABIC =
  /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;

export const ALLOW_MARKER = 'i18n-allow-arabic';
export const SCAN_EXTENSIONS = ['.ts', '.tsx', '.js', '.jsx'];

export function hasArabic(value) {
  return ARABIC.test(value);
}

/** Locale resources and JSON are the ONLY legitimate home of Arabic text. */
export function isExcludedPath(path) {
  const p = normalizePath(path);
  return p.includes('/i18n/locales/') || p.endsWith('.json');
}

export function shouldScan(path) {
  const p = normalizePath(path);
  if (isExcludedPath(p)) return false;
  return SCAN_EXTENSIONS.some((ext) => p.endsWith(ext));
}

export function findArabicViolations(file) {
  if (!shouldScan(file.path)) return [];
  const violations = [];
  const lines = file.source.split('\n');
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i] ?? '';
    if (!hasArabic(line)) continue;
    if (line.includes(ALLOW_MARKER)) continue;
    violations.push({
      file: normalizePath(file.path),
      line: i + 1,
      reason: 'arabic-outside-i18n',
      text: line.trim().slice(0, 120),
    });
  }
  return violations;
}

export function checkFiles(files) {
  return files.flatMap((file) => findArabicViolations(file));
}

function main() {
  const roots = ['src', 'tests', 'scripts'];
  const files = [];
  for (const root of roots) {
    for (const path of walkFiles(root, SCAN_EXTENSIONS)) {
      files.push({ path, source: readText(path) });
    }
  }
  const violations = checkFiles(files);
  if (violations.length > 0) {
    for (const v of violations) {
      console.error(`[arabic] ${v.file}:${v.line} ${v.reason} -> ${v.text}`);
    }
    console.error(
      `[arabic] ${violations.length} violation(s). Move text to src/i18n/locales or add // ${ALLOW_MARKER} on the same line.`,
    );
    process.exitCode = 1;
    return;
  }
  console.log(`[arabic] OK - ${files.length} file(s) checked.`);
}

if (normalizePath(process.argv[1] ?? '').endsWith('scripts/check-arabic.js')) main();
