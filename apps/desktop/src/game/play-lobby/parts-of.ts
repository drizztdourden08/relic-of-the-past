/* @layer renderer-lib @kind logic */
import { PART_CHARS } from './play-lobby.constants';
import type { EntryPart } from './play-lobby.type';

const partsOf = (entry: unknown): EntryPart[] => {
  const text = JSON.stringify(entry);
  const key = crypto.randomUUID();
  const count = Math.max(1, Math.ceil(text.length / PART_CHARS));
  return Array.from({ length: count }, (_, at) => ({ key, at, count, text: text.slice(at * PART_CHARS, (at + 1) * PART_CHARS) }));
};

export { partsOf };
