// Production bundle guard: no service_role reference and no demo marker.
// Pure helpers are exported for unit testing on synthetic bundle text.
import { normalizePath, readText, walkFiles } from './lib/walk.js';

export const SCAN_EXTENSIONS = ['.js', '.mjs', '.html', '.css', '.json'];

export const FORBIDDEN_TOKENS = [
  { token: 'service_role', reason: 'service-role-reference' },
  { token: 'AZIB_DEMO', reason: 'demo-marker' },
  { token: 'demo-notice', reason: 'demo-component' },
];

export function findBundleViolations(file) {
  const violations = [];
  for (const { token, reason } of FORBIDDEN_TOKENS) {
    const index = file.source.indexOf(token);
    if (index === -1) continue;
    violations.push({
      file: normalizePath(file.path),
      reason,
      token,
      index,
    });
  }
  return violations;
}

export function checkFiles(files) {
  return files.flatMap((file) => findBundleViolations(file));
}

function main() {
  const root = process.argv[2] ?? 'dist';
  const paths = walkFiles(root, SCAN_EXTENSIONS);
  if (paths.length === 0) {
    console.error(`[bundle] No build output found in "${root}". Run npm run build:prod first.`);
    process.exitCode = 1;
    return;
  }
  const violations = checkFiles(paths.map((path) => ({ path, source: readText(path) })));
  if (violations.length > 0) {
    for (const v of violations) {
      console.error(`[bundle] ${v.file}: ${v.reason} ("${v.token}")`);
    }
    console.error(`[bundle] ${violations.length} violation(s) in the production bundle.`);
    process.exitCode = 1;
    return;
  }
  console.log(`[bundle] OK - ${paths.length} file(s) checked in "${root}".`);
}

if (normalizePath(process.argv[1] ?? '').endsWith('scripts/check-bundle.js')) main();
