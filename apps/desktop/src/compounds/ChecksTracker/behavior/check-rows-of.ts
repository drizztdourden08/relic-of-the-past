/* @layer renderer-components @kind logic */
import type { CheckEntry, CheckRow } from '../ChecksTracker.type';

const checkRowsOf = (entries: readonly CheckEntry[], perRow: number): CheckRow[] =>
  Array.from({ length: Math.ceil(entries.length / perRow) }, (_, at) => {
    const held = entries.slice(at * perRow, (at + 1) * perRow);
    return { key: held[0]?.key ?? String(at), entries: held };
  });

export { checkRowsOf };
