import { useState } from 'react';
import { placeOrder } from './money/order';
import { refund } from './money/refund';
import { ThemeButton } from './components/ThemeButton';
import { PaymentParts } from './components/PaymentParts';
import { TotalSlider } from './components/TotalSlider';
import { OrderButtons } from './components/OrderButtons';
import { OrderMessage } from './components/OrderMessage';
import type { Entry } from './money/ledger';
import styles from './App.module.css';

export const App = () => {
  const [total, setTotal] = useState(4000);
  const [refunds] = useState(() => new Map<string, Entry[]>());
  const [refunded, setRefunded] = useState<Entry[]>();
  const [taps, setTaps] = useState(0);
  const [orderId, setOrderId] = useState(1);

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
            <PaymentParts order={order} ledger={ledger} cancelled={taps > 0} />
            <OrderMessage total={total} taps={taps} ledger={ledger} />
            <TotalSlider total={total} onTotalChange={startOrder} />
            <OrderButtons
              cancelled={taps > 0}
              onCancel={cancel}
              onOrderAgain={() => startOrder(total)}
            />
          </section>
        </div>
      </main>
    </>
  );
};
