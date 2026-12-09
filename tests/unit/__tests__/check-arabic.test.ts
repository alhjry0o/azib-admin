// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  checkFiles,
  findArabicViolations,
  hasArabic,
  shouldScan,
} from '../../../scripts/check-arabic.js';

const AR = '\u0645\u0631\u062d\u0628\u0627';

describe('check-arabic', () => {
  it('detects Arabic characters and ignores plain Latin text', () => {
    expect(hasArabic(AR)).toBe(true);
    expect(hasArabic('AZIB Admin')).toBe(false);
  });

  it('excludes locale resources and JSON, scans source extensions', () => {
    expect(shouldScan('src/i18n/locales/ar.json')).toBe(false);
    expect(shouldScan('src/data/labels.json')).toBe(false);
    expect(shouldScan('src/features/start/StartPage.tsx')).toBe(true);
    expect(shouldScan('scripts/check-arabic.js')).toBe(true);
    expect(shouldScan('README.md')).toBe(false);
  });

  it('reports the exact line of an unmarked Arabic literal', () => {
    const source = ['const a = 1;', `const label = '${AR}';`, 'const b = 2;'].join('\n');
    const violations = findArabicViolations({ path: 'src/x.ts', source });
    expect(violations).toHaveLength(1);
    expect(violations[0]?.line).toBe(2);
    expect(violations[0]?.reason).toBe('arabic-outside-i18n');
  });

  it('accepts the same-line allow marker only', () => {
    const allowed = `const label = '${AR}'; // i18n-allow-arabic`;
    expect(findArabicViolations({ path: 'src/x.ts', source: allowed })).toEqual([]);
    const otherLine = `// i18n-allow-arabic\nconst label = '${AR}';`;
    expect(findArabicViolations({ path: 'src/x.ts', source: otherLine })).toHaveLength(1);
  });

  it('aggregates violations across files and skips excluded ones', () => {
    const violations = checkFiles([
      { path: 'src/i18n/locales/ar.json', source: `{"a":"${AR}"}` },
      { path: 'src/a.ts', source: `const x = '${AR}';` },
      { path: 'src/b.ts', source: 'const y = 1;' },
    ]);
    expect(violations).toHaveLength(1);
    expect(violations[0]?.file).toBe('src/a.ts');
  });
});
