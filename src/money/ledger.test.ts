import { expect, test } from 'vitest';
import { balance, post } from './ledger';

test("errors if entries don't sum to 0", () => {
  expect(() => post([], [{ account: 'driver', cents: 600 }])).toThrow(
    'entries must add up to zero'
  );
});

test('saves balanced entries and adds up each account', () => {
  const ledger = post(
    [],
    [
      { account: 'customer', cents: -600 },
      { account: 'driver', cents: 600 }
    ]
  );

  expect(balance(ledger, 'driver')).toBe(600);
  expect(balance(ledger, 'customer')).toBe(-600);
});
