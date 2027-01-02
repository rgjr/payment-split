export type TopicKey = 'cents' | 'split' | 'refund' | 'ledger';

export interface Topic {
  key: TopicKey;
  name: string;
}

export const topics: Topic[] = [
  { key: 'cents', name: 'Use whole cents' },
  { key: 'split', name: 'Split every cent' },
  { key: 'refund', name: 'Refund only once' },
  { key: 'ledger', name: 'Balance the ledger' }
];
