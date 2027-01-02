import formatCode from '../money/format.ts?raw';
import splitCode from '../money/split.ts?raw';
import refundCode from '../money/refund.ts?raw';
import ledgerCode from '../money/ledger.ts?raw';
import { shownPart } from '../utils/shownPart';

export type TopicKey = 'cents' | 'split' | 'refund' | 'ledger';

export interface Topic {
  key: TopicKey;
  name: string;
  explanation: string;
  code: string;
}

export const topics: Topic[] = [
  {
    key: 'cents',
    name: 'Use whole cents',
    explanation:
      "Computers can't store most decimals exactly, so 0.1 + 0.2 comes out as 0.30000000000000004. Small errors like that add up. Whole cents don't have the problem.",
    code: shownPart(formatCode)
  },
  {
    key: 'split',
    name: 'Split every cent',
    explanation:
      "If you round five shares separately, a cent can go missing. So the restaurant gets exactly what's left, and the total always matches.",
    code: shownPart(splitCode)
  },
  {
    key: 'refund',
    name: 'Refund only once',
    explanation:
      'People tap twice, and bad connections resend requests. Each cancellation carries a key, so a repeat gets the first refund back instead of a second one. This is called idempotency.',
    code: shownPart(refundCode)
  },
  {
    key: 'ledger',
    name: 'Balance the ledger',
    explanation:
      "Money can't appear or disappear. Every payment and refund is saved as entries that cancel out. If they don't, nothing is saved.",
    code: shownPart(ledgerCode)
  }
];
