import styles from './App.module.css';
import { ThemeButton } from './components/ThemeButton';

export const App = () => (
  <>
    <header className={styles.corner}>
      <ThemeButton />
    </header>
    <main className={styles.page}>
      <h1 className={styles.headline}>
        You paid $40 for dinner delivery. Who got the money?
      </h1>
    </main>
  </>
);
