/* @layer shared-run @kind logic */
import type { RunEventId } from '../record/run-record.type';
import { freshSplitId } from './fresh-split-id';
import { FINISH_EVENT } from './split.constants';
import type { ListedSplit } from './split.type';
import { withFinish } from './with-finish';

const editable = (splits: readonly ListedSplit[]): ListedSplit[] => splits.filter((split) => split.event !== FINISH_EVENT);

const add = (splits: readonly ListedSplit[], event: RunEventId): ListedSplit[] => {
  const id = freshSplitId(splits.map((split) => split.id), event);
  return withFinish([...editable(splits), { id, name: null, event }]);
};

const remove = (splits: readonly ListedSplit[], id: string): ListedSplit[] =>
  withFinish(editable(splits).filter((split) => split.id !== id));

const move = (splits: readonly ListedSplit[], id: string, by: number): ListedSplit[] => {
  const rows = editable(splits);
  const from = rows.findIndex((split) => split.id === id);
  const to = from + by;
  const moved = rows[from];
  if (moved === undefined || to < 0 || to >= rows.length) return withFinish(rows);
  rows.splice(from, 1);
  rows.splice(to, 0, moved);
  return withFinish(rows);
};

const change = (splits: readonly ListedSplit[], id: string, patch: Partial<Pick<ListedSplit, 'name' | 'off'>>): ListedSplit[] =>
  withFinish(editable(splits).map((split) => (split.id === id ? { ...split, ...patch } : split)));

const listEdits = { add, remove, move, change };

export { listEdits };
