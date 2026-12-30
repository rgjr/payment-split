import { expect, test } from 'vitest';
import { balance } from './ledger';
import { placeOrder } from './order';

test('a $40 order pays all five accounts', () => {
  const ledger = placeOrder(4000);

  expect(balance(ledger, 'customer')).toBe(-4000);
  expect(balance(ledger, 'restaurant')).toBe(2337);
  expect(balance(ledger, 'driver')).toBe(600);
  expect(balance(ledger, 'app')).toBe(621);
  expect(balance(ledger, 'tax')).toBe(296);
  expect(balance(ledger, 'cardFee')).toBe(146);
});
