import { format } from '../money/format';
import { balance, type Entry } from '../money/ledger';
import styles from './OrderMessage.module.css';

interface OrderMessageProps {
  total: number;
  taps: number;
  ledger: Entry[];
}

export const OrderMessage = ({ total, taps, ledger }: OrderMessageProps) => {
  let message = `Adds up to exactly ${format(total)}.`;

  if (taps === 1) {
    message = `You got all ${format(total)} back. The card fee isn't returned, so the app loses ${format(balance(ledger, 'cardFee'))}.`;
  } else if (taps > 1) {
    message = `You tapped cancel ${taps} times and still got one refund of ${format(total)}.`;
  }

  return (
    <p className={styles.message} role="status">
      {message}
    </p>
  );
};
