/* @layer shared-run @kind logic */
import type { SplitRow } from './split.type';

const rowWindow = (rows: readonly SplitRow[], count: number): SplitRow[] => {
  if (count <= 0) return [];
  if (rows.length <= count) return [...rows];
  const next = rows.findIndex((row) => !row.reached);
  const current = next === -1 ? rows.length - 1 : next;
  const start = Math.min(Math.max(0, current - (count - 2)), rows.length - count);
  return rows.slice(start, start + count);
};

export { rowWindow };
