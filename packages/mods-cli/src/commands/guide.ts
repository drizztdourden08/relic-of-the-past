/* @layer packages @kind logic */
import { topicLine } from '../guide/topic-line';
import { topicText } from '../guide/topic-text';
import { TOPIC_ORDER } from '../guide/topics.constants';
import { wholeGuide } from '../guide/whole-guide';
import { LISTS } from '../list/lists.constants';
import { UseError } from '../say/use-error';
import { readOptions } from './read-options';
import { WIDTH } from './guide.constants';
import { say } from '../say/say';

const guide = (given: readonly string[]): number => {
  const { words: [name, ...more], flags } = readOptions(given, [], ['all']);
  if (flags.has('all')) say(wholeGuide().trimEnd());
  else if (name === undefined) {
    say('Topics. Read one with: rotp-mod guide <topic>. Read all with: rotp-mod guide --all\n');
    for (const topic of TOPIC_ORDER) say(`${topic.padEnd(WIDTH)}${topicLine(topic).about}`);
  } else {
    const text = more.length > 0 ? null : topicText(name);
    if (text === null && LISTS.has(name)) throw new UseError(`There is no topic "${name}", but a list: rotp-mod list ${name}`);
    if (text === null) throw new UseError(`There is no topic "${[name, ...more].join(' ')}". Topics: ${TOPIC_ORDER.join(', ')}.`);
    say(text);
  }
  return 0;
};

export { guide };
