import type { Topic } from '../content/topics';
import { highlight } from '../utils/highlight';
import styles from './CodeBox.module.css';

interface CodeBoxProps {
  topic: Topic;
}

export const CodeBox = ({ topic }: CodeBoxProps) => {
  return (
    <pre className={styles.box} tabIndex={0} role="region" aria-label="Code">
      <code dangerouslySetInnerHTML={{ __html: highlight(topic.code) }} />
    </pre>
  );
};
