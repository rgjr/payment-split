import { expect, test } from 'vitest';
import { split } from './split';

test('splits a $40 order five ways', () => {
  expect(split(4000)).toEqual({
    restaurant: 2337,
    driver: 600,
    cardFee: 146,
    tax: 296,
    app: 621
  });
});

test('every price adds up to the exact cent', () => {
  for (let dollars = 15; dollars <= 100; dollars++) {
    const total = dollars * 100;
    const shares = split(total);
    const sum =
      shares.restaurant +
      shares.driver +
      shares.cardFee +
      shares.tax +
      shares.app;

    expect(sum).toBe(total);
    expect(Math.min(...Object.values(shares))).toBeGreaterThanOrEqual(0);
  }
});
