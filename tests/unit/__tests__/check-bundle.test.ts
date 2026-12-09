// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  FORBIDDEN_TOKENS,
  checkFiles,
  findBundleViolations,
} from '../../../scripts/check-bundle.js';

describe('check-bundle', () => {
  it('declares the three forbidden tokens', () => {
    expect(FORBIDDEN_TOKENS.map((t) => t.token)).toEqual([
      'service_role',
      'AZIB_DEMO',
      'demo-notice',
    ]);
  });

  it('flags a service_role reference in a built chunk', () => {
    const v = findBundleViolations({ path: 'dist/assets/app.js', source: 'const k="service_role";' });
    expect(v).toHaveLength(1);
    expect(v[0]?.reason).toBe('service-role-reference');
  });

  it('flags a surviving demo marker and demo component', () => {
    expect(findBundleViolations({ path: 'dist/a.js', source: 'x="AZIB_DEMO"' })[0]?.reason).toBe(
      'demo-marker',
    );
    expect(
      findBundleViolations({ path: 'dist/a.js', source: '"demo-notice"' })[0]?.reason,
    ).toBe('demo-component');
  });

  it('passes a clean production chunk', () => {
    expect(findBundleViolations({ path: 'dist/a.js', source: 'console.log(1)' })).toEqual([]);
  });

  it('aggregates across files', () => {
    const v = checkFiles([
      { path: 'dist/a.js', source: 'AZIB_DEMO' },
      { path: 'dist/b.js', source: 'service_role' },
      { path: 'dist/c.css', source: '.x{color:red}' },
    ]);
    expect(v).toHaveLength(2);
  });
});
