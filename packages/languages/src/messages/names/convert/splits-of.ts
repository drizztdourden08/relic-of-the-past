/* @layer shared-game @kind logic */
import { SPACE } from './scan-break.constants';

const splitsOf = (phrase: string): { head: string; tail: string }[] => {
  const splits: { head: string; tail: string }[] = [];
  for (let at = phrase.indexOf(SPACE); at !== -1; at = phrase.indexOf(SPACE, at + 1)) {
    splits.push({ head: phrase.slice(0, at), tail: phrase.slice(at + 1) });
  }
  return splits;
};

export { splitsOf };
