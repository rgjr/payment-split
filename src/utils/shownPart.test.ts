import { expect, test } from 'vitest';
import { shownPart } from './shownPart';

test('keeps only the code between the markers', () => {
  const code = `const hidden = 1;

  // #region shown
  const shown = 2;
  // #endregion
  `;

  expect(shownPart(code)).toBe('const shown = 2;');
});
