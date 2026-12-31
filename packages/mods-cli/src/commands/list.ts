/* @layer packages @kind logic */
import { LISTS } from '../list/lists.constants';
import { UseError } from '../say/use-error';
import { readOptions } from './read-options';
import { say } from '../say/say';

const list = (given: readonly string[]): number => {
  const { words: [name, word = '', ...more] } = readOptions(given, []);
  const read = LISTS.get(name ?? '');
  if (read === undefined || more.length > 0) throw new UseError(`Write one list: rotp-mod list <${[...LISTS.keys()].join(' | ')}> [word]`);
  const lines = read().filter((line) => line.toLowerCase().includes(word.toLowerCase()));
  if (lines.length === 0) throw new UseError(`No line of the list "${name ?? ''}" holds "${word}".`);
  say(lines.join('\n'));
  return 0;
};

export { list };
