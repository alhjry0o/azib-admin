// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { checkFiles, findDeadButtons } from '../../../scripts/check-dead-buttons.js';

describe('check-dead-buttons', () => {
  it('flags an empty arrow handler', () => {
    const v = findDeadButtons({ path: 'a.tsx', source: '<button onClick={() => {}} />' });
    expect(v).toHaveLength(1);
    expect(v[0]?.reason).toBe('empty-handler');
    expect(v[0]?.line).toBe(1);
  });

  it('flags null and undefined handlers', () => {
    expect(findDeadButtons({ path: 'a.tsx', source: '<b onClick={() => null} />' })).toHaveLength(1);
    expect(findDeadButtons({ path: 'a.tsx', source: '<b onClick={undefined} />' })).toHaveLength(1);
    expect(findDeadButtons({ path: 'a.tsx', source: '<b onPress={null} />' })).toHaveLength(1);
  });

  it('flags TODO and FIXME inside a handler', () => {
    const todo = '<b onClick={() => { /* TODO: wire */ }} />';
    const fixme = '<b onSubmit={() => { /* FIXME */ }} />';
    expect(findDeadButtons({ path: 'a.tsx', source: todo })[0]?.reason).toBe('todo-handler');
    expect(findDeadButtons({ path: 'a.tsx', source: fixme })[0]?.reason).toBe('todo-handler');
  });

  it('accepts a handler that actually does something', () => {
    const source = '<button onClick={() => { void setLanguage(next); }} />';
    expect(findDeadButtons({ path: 'a.tsx', source })).toEqual([]);
  });

  it('reports the correct line number and aggregates files', () => {
    const source = ['const a = 1;', '', '<b onClick={() => {}} />'].join('\n');
    const v = checkFiles([
      { path: 'a.tsx', source },
      { path: 'b.tsx', source: '<b onClick={run} />' },
    ]);
    expect(v).toHaveLength(1);
    expect(v[0]?.line).toBe(3);
  });
});
