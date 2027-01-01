import styles from './Intro.module.css';

interface IntroProps {
  total: number;
}

export const Intro = ({ total }: IntroProps) => {
  return (
    <>
      <h1 className={styles.headline}>
        You paid ${total / 100} for dinner delivery. Who got the money?
      </h1>
      <p className={styles.intro}>
        Delivery apps split every payment to the exact cent, then undo it when
        something goes wrong. This is the code that does it.
      </p>
    </>
  );
};
