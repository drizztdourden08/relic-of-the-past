/* @layer bridge-wasm @kind logic */
import { nextChangeId } from './next-change-id';
import { NO_LINKS } from './save-draft.constants';
import type { ChangeRequest, SaveDraft, SettleLinks } from './save-draft.type';
import { stampWrites } from './stamp-writes';

const applyChange = (draft: SaveDraft, change: ChangeRequest, settle: SettleLinks = NO_LINKS): SaveDraft => {
  const block = draft.block.slice();
  const writes = stampWrites(block, change.writes);
  const linked = stampWrites(block, settle(block, writes));
  if (writes.length === 0 && linked.length === 0) return draft;
  const { cause, labelKey, labelArgs, fieldId } = change;
  const entry = { id: nextChangeId(draft), cause, labelKey, labelArgs, fieldId, writes, linked };
  return { base: draft.base, block, log: [...draft.log, entry], undone: [] };
};

export { applyChange };
