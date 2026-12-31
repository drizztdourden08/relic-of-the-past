/* @layer packages @kind logic */
import { topicText } from './topic-text';

const topicLine = (name: string): { title: string; about: string } => {
  const [title = '', , about = ''] = (topicText(name) ?? '').split('\n');
  return { title: title.replace(/^# /, ''), about };
};

export { topicLine };
