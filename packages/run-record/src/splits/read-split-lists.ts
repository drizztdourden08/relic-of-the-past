/* @layer shared-run @kind logic */
import { DEFAULT_LIST_ID } from './default-splits.constants';
import { defaultList } from './default-list';
import type { ListedSplit, SplitList, SplitLists } from './split.type';
import { withFinish } from './with-finish';

const isText = (value: unknown): value is string => typeof value === 'string' && value.length > 0;

const splitOf = (raw: unknown): ListedSplit | null => {
  const { id, name, event, off } = (raw ?? {}) as Record<string, unknown>;
  if (!isText(id) || !isText(event)) return null;
  return { id, name: isText(name) ? name : null, event, ...(off === true ? { off: true } : {}) };
};

const listOf = (raw: unknown): SplitList | null => {
  const { id, name, splits } = (raw ?? {}) as Record<string, unknown>;
  if (!isText(id) || !Array.isArray(splits)) return null;
  const kept = splits.map(splitOf).filter((split) => split !== null);
  return { id, name: typeof name === 'string' ? name : '', splits: withFinish(kept) };
};

const readSplitLists = (raw: unknown): SplitLists => {
  const { activeId, lists } = (raw ?? {}) as Record<string, unknown>;
  const kept = (Array.isArray(lists) ? lists : []).map(listOf).filter((list) => list !== null);
  const all = kept.some((list) => list.id === DEFAULT_LIST_ID) ? kept : [defaultList(), ...kept];
  const active = all.find((list) => list.id === activeId) ?? all[0];
  return { activeId: active?.id ?? DEFAULT_LIST_ID, lists: all };
};

export { readSplitLists };
