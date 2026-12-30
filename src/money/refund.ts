import { post } from './ledger';
import type { Entry } from './ledger';

const undo = (entries: Entry[]) => {
  return entries.map((entry) => ({
    account: entry.account === 'cardFee' ? 'app' : entry.account,
    cents: -entry.cents
  }));
};

// #region shown
export const refund = (
  refunds: Map<string, Entry[]>,
  key: string,
  ledger: Entry[]
) => {
  const first = refunds.get(key);

  if (first) return first;

  const refunded = post(ledger, undo(ledger));
  refunds.set(key, refunded);

  return refunded;
};
// #endregion
