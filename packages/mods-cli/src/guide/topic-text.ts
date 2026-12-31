/* @layer packages @kind logic */
import { FILLS } from './fills/fills.constants';
import { TOPIC_TEXTS } from './topics.constants';

const FILL_RE = /\{\{([a-z-]+)(?: ([^}]+))?\}\}/g;
const HEAD_RE = /^<!--.*-->\n/;

const topicText = (name: string): string | null => {
  const text = TOPIC_TEXTS[`./topics/${name}.md`];
  if (text === undefined) return null;
  return text.replace(HEAD_RE, '').replace(FILL_RE, (whole, fill: string, about?: string) => {
    const read = FILLS.get(fill);
    if (read === undefined) throw new Error(`The topic "${name}" asks for ${whole}, and nothing fills it.`);
    return read(about ?? '');
  }).trim();
};

export { topicText };
