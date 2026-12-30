import { expect, test } from 'vitest';
import { balance, post } from './ledger';
import { refund } from './refund';

const order = post(
  [],
  [
    { account: 'customer', cents: -4000 },
    { account: 'restaurant', cents: 2337 },
    { account: 'driver', cents: 600 },
    { account: 'app', cents: 621 },
    { account: 'tax', cents: 296 },
    { account: 'cardFee', cents: 146 }
  ]
);

test('cancelling gives the customer everything back', () => {
  const ledger = refund(new Map(), 'order-1', order);

  expect(balance(ledger, 'customer')).toBe(0);
  expect(balance(ledger, 'restaurant')).toBe(0);
  expect(balance(ledger, 'driver')).toBe(0);
  expect(balance(ledger, 'app')).toBe(-146);
  expect(balance(ledger, 'tax')).toBe(0);
  expect(balance(ledger, 'cardFee')).toBe(146);
});

test('cancelling twice gives back the same refund', () => {
  const refunds = new Map();
  const first = refund(refunds, 'order-1', order);
  const second = refund(refunds, 'order-1', order);

  expect(second).toBe(first);
});
