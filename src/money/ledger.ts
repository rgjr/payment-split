export type Entry = {
  account: string;
  cents: number;
};

const sum = (entries: Entry[]) => {
  let total = 0;

  for (const entry of entries) {
    total += entry.cents;
  }

  return total;
};

// #region shown
export const post = (ledger: Entry[], entries: Entry[]) => {
  if (sum(entries) !== 0) {
    throw new Error('entries must add up to zero');
  }

  return [...ledger, ...entries];
};
// #endregion

export const balance = (ledger: Entry[], account: string) => {
  const matching = ledger.filter((entry) => entry.account === account);

  return sum(matching);
};
