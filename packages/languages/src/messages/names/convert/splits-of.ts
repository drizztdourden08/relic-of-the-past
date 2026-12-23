/* @layer shared-game @kind logic */
import { glyphKind } from './glyph-kind';
import { SPACE } from './scan-break.constants';
import type { PhraseSplit } from './scan-break.type';

const splitsOf = (phrase: string): PhraseSplit[] => {
  const splits: PhraseSplit[] = [];
  for (let at = 1; at < phrase.length; at += 1) {
    if (phrase[at] === SPACE) splits.push({ head: phrase.slice(0, at), tail: phrase.slice(at + 1) });
    else if (glyphKind(phrase[at]) !== 'other') splits.push({ head: phrase.slice(0, at), tail: phrase.slice(at) });
  }
  return splits;
};

export { splitsOf };
