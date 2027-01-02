import { useOrder } from './hooks/useOrder';
import { Header } from './components/Header';
import { Intro } from './components/Intro';
import { PaymentParts } from './components/PaymentParts';
import { TotalSlider } from './components/TotalSlider';
import { OrderButtons } from './components/OrderButtons';
import { OrderMessage } from './components/OrderMessage';
import styles from './App.module.css';

export const App = () => {
  const { total, order, ledger, taps, cancel, startOrder } = useOrder();

  return (
    <>
      <Header />
      <main className={styles.page}>
        <Intro total={total} />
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
