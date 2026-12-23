/* @layer renderer-components @kind logic */
import type { RawEntry } from '../RawTab.type';

/** Every byte the entries cover. */
const keptOffsets = (entries: readonly RawEntry[]): ReadonlySet<number> => new Set(
  entries.flatMap(({ offset, width }) => Array.from({ length: width }, (_, byte) => offset + byte)),
);

export { keptOffsets };
