import { useState } from 'react';
import { topics, type TopicKey } from '../content/topics';

export const useTopic = () => {
  const [topic, setTopic] = useState<TopicKey>('split');
  const selectedTopic = topics.find(({ key }) => key === topic);

  return {
    topic,
    selectedTopic,
    setTopic
  };
};
