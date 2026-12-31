/* @layer packages @kind logic */
import { UseError } from '../say/use-error';
import type { Options } from './options.type';

const readOptions = (given: readonly string[], withValue: readonly string[], alone: readonly string[] = []): Options => {
  const words: string[] = [];
  const values = new Map<string, string>();
  const flags = new Set<string>();
  for (let at = 0; at < given.length; at += 1) {
    const word = given[at] ?? '';
    const [name = '', joined] = word.startsWith('--') ? word.slice(2).split(/=(.*)/s) : [];
    if (!word.startsWith('--')) words.push(word);
    else if (alone.includes(name)) flags.add(name);
    else if (withValue.includes(name)) {
      const value = joined ?? given[at + 1];
      if (value === undefined || (joined === undefined && value.startsWith('--'))) throw new UseError(`--${name} needs a value after it.`);
      values.set(name, value);
      if (joined === undefined) at += 1;
    } else throw new UseError(`There is no option --${name} here. Options: ${[...withValue, ...alone].map((one) => `--${one}`).join(', ')}.`);
  }
  return { words, values, flags };
};

export { readOptions };
