/* @layer packages @kind logic */
import { topicLine } from '../guide/topic-line';
import { topicText } from '../guide/topic-text';
import { TOPIC_ORDER } from '../guide/topics.constants';
import { wholeGuide } from '../guide/whole-guide';
import { UseError } from '../say/use-error';
import { readOptions } from './read-options';

const WIDTH = 16;

const guide = (given: readonly string[]): number => {
  const { words: [name, ...more], flags } = readOptions(given, [], ['all']);
  if (flags.has('all')) console.log(wholeGuide().trimEnd());
  else if (name === undefined) {
    console.log('Topics. Read one with: rotp-mod guide <topic>. Read all with: rotp-mod guide --all\n');
    for (const topic of TOPIC_ORDER) console.log(`${topic.padEnd(WIDTH)}${topicLine(topic).about}`);
  } else {
    const text = more.length > 0 ? null : topicText(name);
    if (text === null) throw new UseError(`There is no topic "${[name, ...more].join(' ')}". Topics: ${TOPIC_ORDER.join(', ')}.`);
    console.log(text);
  }
  return 0;
};

export { guide };
