/* @layer renderer-components @kind logic */
import { EDGE_HYPHENS, FALLBACK_KEY, KEY_LENGTH, MARKS, NOT_KEY } from './name-key-of.constants';

const stemOf = (text: string): string => {
  const plain = text.normalize('NFD').replace(MARKS, '').toLowerCase().replace(NOT_KEY, '-');
  const stem = plain.slice(0, KEY_LENGTH).replace(EDGE_HYPHENS, '');
  if (stem === '') return FALLBACK_KEY;
  return /^[a-z]/.test(stem) ? stem : `${FALLBACK_KEY}-${stem}`;
};

const nameKeyOf = (text: string, isTaken: (key: string) => boolean): string => {
  const stem = stemOf(text);
  if (!isTaken(stem)) return stem;
  let n = 2;
  while (isTaken(`${stem}-${n}`)) n += 1;
  return `${stem}-${n}`;
};

export { nameKeyOf };
