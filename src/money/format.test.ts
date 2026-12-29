import { expect, test } from 'vitest';
import { format } from './format';

test('formats cents into dollars', () => {
  expect(format(4000)).toBe('$40.00');
  expect(format(600)).toBe('$6.00');
  expect(format(5)).toBe('$0.05');
  expect(format(-146)).toBe('-$1.46');
});
