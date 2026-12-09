import { describe, expect, it } from 'vitest';
import { cn } from '@/utils/cn';

describe('cn', () => {
  it('joins truthy class names and drops falsy ones', () => {
    expect(cn('a', false, null, undefined, 'b')).toBe('a b');
  });

  it('resolves conflicting tailwind utilities in favour of the last one', () => {
    expect(cn('px-2', 'px-4')).toBe('px-4');
  });

  it('returns an empty string for no input', () => {
    expect(cn()).toBe('');
  });
});
