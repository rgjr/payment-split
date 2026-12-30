import { useState } from 'react';
import styles from './App.module.css';
import { ThemeButton } from './components/ThemeButton';

export const App = () => {
  const [total] = useState(4000);

  return (
    <>
      <header className={styles.corner}>
        <ThemeButton />
      </header>
      <main className={styles.page}>
        <h1 className={styles.headline}>
          You paid ${total / 100} for dinner delivery. Who got the money?
        </h1>
      </main>
    </>
  );
};
