/* @layer packages @kind logic */
import { APP_VERSION } from '../facts/app-facts.constants';
import { topicLine } from './topic-line';
import { topicText } from './topic-text';
import { TOPIC_ORDER } from './topics.constants';

const deeper = (text: string): string => {
  let isCode = false;
  return text.split('\n').map((line) => {
    if (line.startsWith('```')) isCode = !isCode;
    return !isCode && /^#+ /.test(line) ? `#${line}` : line;
  }).join('\n');
};

const wholeGuide = (): string => {
  const list = TOPIC_ORDER.map((name) => `- ${topicLine(name).title} (\`rotp-mod guide ${name}\`)`);
  const topics = TOPIC_ORDER.map((name) => deeper(topicText(name) ?? ''));
  return `# Making mods for Relic of the Past\n\nThe complete guide of rotp-mod ${APP_VERSION}. Everything a mod can do stands here. What does not stand here does not exist.\n\n${list.join('\n')}\n\n${topics.join('\n\n')}\n`;
};

export { wholeGuide };
