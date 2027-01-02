import type { Topic } from '../content/topics';
import styles from './Explanation.module.css';

interface ExplanationProps {
  topic: Topic;
}

export const Explanation = ({ topic }: ExplanationProps) => {
  return (
    <p className={styles.explanation} aria-live="polite">
      {topic.explanation}
    </p>
  );
};
