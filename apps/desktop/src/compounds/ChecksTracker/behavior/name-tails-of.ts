/* @layer renderer-components @kind logic */
import { LONGEST_TAIL, MIN_SHARED_LETTERS, MIN_SHARED_PART, UNSPACED_LETTER, WORD_EDGE } from './name-tails.constants';

const sharedLetters = (a: string, b: string): number => {
  const end = Math.min(a.length, b.length);
  let at = 0;
  while (at < end && a[at] === b[at]) at++;
  return at;
};

const isAlike = (name: string, shared: number): boolean =>
  shared >= MIN_SHARED_LETTERS && shared >= name.length * MIN_SHARED_PART;

const wordStart = (name: string, at: number): number => {
  const last = Math.min(at, name.length - 1);
  let start = last;
  while (start > 0 && !WORD_EDGE.test(name.charAt(start - 1))) start--;
  return start === 0 && UNSPACED_LETTER.test(name.charAt(last)) ? last : start;
};

const differencesFrom = (name: string, neighbours: Iterable<string>): number[] => {
  const starts: number[] = [];
  for (const other of neighbours) {
    const shared = sharedLetters(name, other);
    if (!isAlike(name, shared)) break;
    starts.push(wordStart(name, shared));
  }
  return starts;
};

const tailStart = (name: string, starts: readonly number[]): number => {
  const fitting = starts.filter((start) => name.length - start <= LONGEST_TAIL);
  return fitting.length > 0 ? Math.min(...fitting) : Math.max(0, ...starts);
};

const nameTailsOf = (names: Iterable<string>): ReadonlyMap<string, number> => {
  const sorted = [...new Set(names)].sort();
  const tails = new Map<string, number>();
  sorted.forEach((name, at) => {
    const start = tailStart(name, [
      ...differencesFrom(name, sorted.slice(0, at).reverse()),
      ...differencesFrom(name, sorted.slice(at + 1)),
    ]);
    if (start > 0) tails.set(name, start);
  });
  return tails;
};

export { nameTailsOf };
