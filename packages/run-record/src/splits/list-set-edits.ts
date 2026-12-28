/* @layer shared-run @kind logic */
import { activeListOf } from './active-list-of';
import { DEFAULT_LIST_ID } from './default-splits.constants';
import { defaultList } from './default-list';
import type { SplitList, SplitLists } from './split.type';

const freshListId = (lists: readonly SplitList[]): string => {
  let n = 1;
  while (lists.some((list) => list.id === `list-${n}`)) n += 1;
  return `list-${n}`;
};

const select = (kept: SplitLists, id: string): SplitLists => ({ ...kept, activeId: id });

const appended = (kept: SplitLists, name: string, from: SplitList): SplitLists => {
  const id = freshListId(kept.lists);
  return { activeId: id, lists: [...kept.lists, { id, name, splits: from.splits.map((split) => ({ ...split })) }] };
};

const create = (kept: SplitLists, name: string): SplitLists => appended(kept, name, defaultList());

const copy = (kept: SplitLists, name: string): SplitLists => appended(kept, name, activeListOf(kept));

const update = (kept: SplitLists, patch: Partial<Pick<SplitList, 'name' | 'splits'>>): SplitLists => {
  const { id } = activeListOf(kept);
  return { ...kept, lists: kept.lists.map((list) => (list.id === id ? { ...list, ...patch } : list)) };
};

const drop = (kept: SplitLists): SplitLists => {
  const { id } = activeListOf(kept);
  if (id === DEFAULT_LIST_ID) return kept;
  return { activeId: DEFAULT_LIST_ID, lists: kept.lists.filter((list) => list.id !== id) };
};

const reset = (kept: SplitLists): SplitLists => update(kept, { splits: defaultList().splits });

const listSetEdits = { select, create, copy, update, drop, reset };

export { listSetEdits };
