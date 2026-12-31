/* @layer packages @kind logic */
import { LISTS } from '../list/lists.constants';
import { UseError } from '../say/use-error';
import { readOptions } from './read-options';
import { say } from '../say/say';

const list = (given: readonly string[]): number => {
  const { words: [name, ...more] } = readOptions(given, []);
  const read = LISTS.get(name ?? '');
  if (read === undefined || more.length > 0) throw new UseError(`Write one list: rotp-mod list <${[...LISTS.keys()].join(' | ')}>`);
  say(read().join('\n'));
  return 0;
};

export { list };
