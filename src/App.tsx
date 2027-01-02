import { useOrder } from './hooks/useOrder';
import { useTopic } from './hooks/useTopic';
import { Header } from './components/Header';
import { Intro } from './components/Intro';
import { PaymentParts } from './components/PaymentParts';
import { TotalSlider } from './components/TotalSlider';
import { OrderButtons } from './components/OrderButtons';
import { OrderMessage } from './components/OrderMessage';
import { TopicPicker } from './components/TopicPicker';
import { Explanation } from './components/Explanation';
import { CodeBox } from './components/CodeBox';
import { Footer } from './components/Footer';
import styles from './App.module.css';

export const App = () => {
  const { total, order, ledger, taps, cancel, startOrder } = useOrder();
  const { topic, selectedTopic, setTopic } = useTopic();

  const cancelOrder = () => {
    cancel();
    setTopic(taps === 0 ? 'ledger' : 'refund');
  };

  const newOrder = (newTotal: number) => {
    startOrder(newTotal);
    setTopic('split');
  };

  return (
    <>
      <Header />
      <main className={styles.page}>
        <Intro total={total} />
        <div className={styles.halves}>
          <section>
            <PaymentParts order={order} ledger={ledger} cancelled={taps > 0} />
            <OrderMessage total={total} taps={taps} ledger={ledger} />
            <TotalSlider total={total} onTotalChange={newOrder} />
            <OrderButtons
              cancelled={taps > 0}
              onCancel={cancelOrder}
              onOrderAgain={() => newOrder(total)}
            />
          </section>
          <div className={styles.line} />
          <section>
            <TopicPicker selected={topic} onSelect={setTopic} />
            {selectedTopic && (
              <>
                <Explanation topic={selectedTopic} />
                <CodeBox topic={selectedTopic} />
              </>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
};
