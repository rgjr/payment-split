import { balance, type Entry } from '../money/ledger';
import { format } from '../money/format';
import styles from './PaymentParts.module.css';

interface PaymentPartsProps {
  order: Entry[];
  ledger: Entry[];
  cancelled: boolean;
}

const parts = [
  {
    account: 'restaurant',
    name: 'Restaurant',
    reason: 'gets the rest',
    after: 'gave it back'
  },
  {
    account: 'driver',
    name: 'Driver',
    reason: 'flat delivery pay',
    after: 'gave it back'
  },
  {
    account: 'app',
    name: 'Delivery app',
    reason: '20% of the food',
    after: 'covers the card fee'
  },
  {
    account: 'tax',
    name: 'Sales tax',
    reason: '8%, included',
    after: 'gave it back'
  },
  {
    account: 'cardFee',
    name: 'Card fee',
    reason: '2.9% + 30¢',
    after: 'is not returned'
  }
];

export const PaymentParts = ({
  order,
  ledger,
  cancelled
}: PaymentPartsProps) => {
  return (
    <>
      <div
        className={`${styles.bar} ${cancelled ? styles.cancelled : ''}`}
        aria-hidden="true"
      >
        {parts.map((part) => (
          <span
            key={part.account}
            className={styles[part.account]}
            style={{ flexGrow: balance(order, part.account) }}
          />
        ))}
      </div>
      <ul className={styles.rows}>
        {parts.map((part) => (
          <li key={part.account} className={styles.row}>
            <span className={`${styles.swatch} ${styles[part.account]}`} />
            <span>
              <strong>{part.name}</strong>{' '}
              <span className={styles.reason}>
                {cancelled ? part.after : part.reason}
              </span>
            </span>{' '}
            <span className={styles.amount}>
              {format(balance(ledger, part.account))}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
};
