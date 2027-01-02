import type { Topic } from '../content/topics';
import styles from './CodeBox.module.css';

interface CodeBoxProps {
  topic: Topic;
}

export const CodeBox = ({ topic }: CodeBoxProps) => {
  return (
    <pre className={styles.box} tabIndex={0} role="region" aria-label="Code">
      <code>{topic.code}</code>
    </pre>
  );
};
