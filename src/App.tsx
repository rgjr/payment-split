import { useRef, useState } from 'react';
import { format } from './money/format';
import { balance } from './money/ledger';
import { placeOrder } from './money/order';
import { refund } from './money/refund';
import styles from './App.module.css';
import { ThemeButton } from './components/ThemeButton';
import type { Entry } from './money/ledger';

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

export const App = () => {
  const [total, setTotal] = useState(4000);
  const [refunds] = useState(() => new Map<string, Entry[]>());
  const [refunded, setRefunded] = useState<Entry[]>();
  const [taps, setTaps] = useState(0);
  const [orderId, setOrderId] = useState(1);
  const cancelButton = useRef<HTMLButtonElement>(null);

  const order = placeOrder(total);
  const ledger = refunded ?? order;

  const cancel = () => {
    setRefunded(refund(refunds, `order-${orderId}`, order));
    setTaps(taps + 1);
  };

  const startOrder = (newTotal: number) => {
    setTotal(newTotal);
    setOrderId(orderId + 1);
    setRefunded(undefined);
    setTaps(0);
  };

  const orderAgain = () => {
    startOrder(total);
    cancelButton.current?.focus();
  };

  let message = `Adds up to exactly ${format(total)}.`;

  if (taps === 1) {
    message = `You got all ${format(total)} back. The card fee isn't returned, so the app loses ${format(balance(ledger, 'cardFee'))}.`;
  } else if (taps > 1) {
    message = `You tapped cancel ${taps} times and still got one refund of ${format(total)}.`;
  }

  return (
    <>
      <header className={styles.corner}>
        <ThemeButton />
      </header>
      <main className={styles.page}>
        <h1 className={styles.headline}>
          You paid ${total / 100} for dinner delivery. Who got the money?
        </h1>
        <p className={styles.intro}>
          Delivery apps split every payment to the exact cent, then undo it when
          something goes wrong. This is the code that does it.
        </p>
        <div className={styles.halves}>
          <section>
            <div
              className={`${styles.bar} ${taps > 0 ? styles.cancelled : ''}`}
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
                  <span
                    className={`${styles.swatch} ${styles[part.account]}`}
                  />
                  <span>
                    <strong>{part.name}</strong>{' '}
                    <span className={styles.reason}>
                      {taps > 0 ? part.after : part.reason}
                    </span>
                  </span>{' '}
                  <span className={styles.amount}>
                    {format(balance(ledger, part.account))}
                  </span>
                </li>
              ))}
            </ul>
            <p className={styles.message} role="status">
              {message}
            </p>
            <div className={styles.total}>
              <label htmlFor="total">Order total</label>
              <strong>${total / 100}</strong>
            </div>
            <input
              className={styles.slider}
              id="total"
              type="range"
              min={15}
              max={100}
              value={total / 100}
              onChange={(event) => startOrder(Number(event.target.value) * 100)}
            />
            <button
              type="button"
              className={styles.cancel}
              onClick={cancel}
              ref={cancelButton}
            >
              {taps === 0 ? 'Cancel the order' : 'Tap cancel again'}
            </button>
            {taps > 0 && (
              <button
                type="button"
                className={styles.again}
                onClick={orderAgain}
              >
                Order again
              </button>
            )}
          </section>
        </div>
      </main>
    </>
  );
};
