import { useState } from 'react';
import { format } from './money/format';
import { balance } from './money/ledger';
import { placeOrder } from './money/order';
import styles from './App.module.css';
import { ThemeButton } from './components/ThemeButton';

const parts = [
  { account: 'restaurant', name: 'Restaurant', reason: 'gets the rest' },
  { account: 'driver', name: 'Driver', reason: 'flat delivery pay' },
  { account: 'app', name: 'Delivery app', reason: '20% of the food' },
  { account: 'tax', name: 'Sales tax', reason: '8%, included' },
  { account: 'cardFee', name: 'Card fee', reason: '2.9% + 30¢' }
];

export const App = () => {
  const [total, setTotal] = useState(4000);
  const ledger = placeOrder(total);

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
        <div className={styles.bar} aria-hidden="true">
          {parts.map((part) => (
            <span
              key={part.account}
              className={styles[part.account]}
              style={{ flexGrow: balance(ledger, part.account) }}
            />
          ))}
        </div>
        <ul className={styles.rows}>
          {parts.map((part) => (
            <li key={part.account} className={styles.row}>
              <span className={`${styles.swatch} ${styles[part.account]}`} />
              <span>
                <strong>{part.name}</strong>{' '}
                <span className={styles.reason}>{part.reason}</span>
              </span>{' '}
              <span className={styles.amount}>
                {format(balance(ledger, part.account))}
              </span>
            </li>
          ))}
        </ul>
        <p className={styles.message} role="status">
          Adds up to exactly {format(total)}.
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
          onChange={(event) => setTotal(Number(event.target.value) * 100)}
        />
      </main>
    </>
  );
};
