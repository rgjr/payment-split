import { topics, type TopicKey } from '../content/topics';
import styles from './TopicPicker.module.css';

interface TopicPickerProps {
  selected: TopicKey;
  onSelect: (key: TopicKey) => void;
}

export const TopicPicker = ({ selected, onSelect }: TopicPickerProps) => {
  return (
    <>
      <h2 className={styles.heading}>The code behind what you just did</h2>
      <div className={styles.picker}>
        {topics.map((topic) => (
          <button
            key={topic.key}
            type="button"
            aria-pressed={topic.key === selected}
            onClick={() => onSelect(topic.key)}
          >
            {topic.name}
          </button>
        ))}
      </div>
    </>
  );
};
