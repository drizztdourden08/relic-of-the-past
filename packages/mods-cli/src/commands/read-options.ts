/* @layer packages @kind logic */
import { UseError } from '../say/use-error';
import type { Options } from './options.type';

const splitOption = (word: string): { name: string; joined: string | undefined } => {
  const at = word.indexOf('=');
  return at < 0 ? { name: word.slice(2), joined: undefined } : { name: word.slice(2, at), joined: word.slice(at + 1) };
};

const isValue = (word: string | undefined): word is string => word !== undefined && !word.startsWith('--');

const readOptions = (given: readonly string[], withValue: readonly string[], alone: readonly string[] = []): Options => {
  const waiting = [...given];
  const words: string[] = [];
  const values = new Map<string, string>();
  const flags = new Set<string>();

  const takeOption = (word: string): void => {
    const { name, joined } = splitOption(word);
    if (alone.includes(name)) {
      flags.add(name);
      return;
    }
    if (!withValue.includes(name)) throw new UseError(`There is no option --${name} here. Options: ${[...withValue, ...alone].map((one) => `--${one}`).join(', ')}.`);
    const value = joined ?? (isValue(waiting[0]) ? waiting.shift() : undefined);
    if (value === undefined) throw new UseError(`--${name} needs a value after it.`);
    values.set(name, value);
  };

  for (let word = waiting.shift(); word !== undefined; word = waiting.shift()) {
    if (word.startsWith('--')) takeOption(word);
    else words.push(word);
  }
  return { words, values, flags };
};

export { readOptions };
