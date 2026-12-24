/* @layer bridge-wasm @kind logic */
import { applyChange } from './apply-change';
import { createDraft } from './create-draft';
import { heldCount } from './held-count';
import { mergeWrite } from './merge-write';
import { NO_LINKS } from './save-draft.constants';
import type { SaveDraft, SettleLinks } from './save-draft.type';

const rebaseDraft = (draft: SaveDraft, block: Uint8Array, settle: SettleLinks = NO_LINKS): SaveDraft => {
  const unsaved = draft.log.slice(heldCount(draft, block));
  return unsaved.reduce(
    (next, { cause, labelKey, labelArgs, fieldId, writes }) => applyChange(
      next, { cause, labelKey, labelArgs, fieldId, writes: writes.map((write) => mergeWrite(next.block, write)) }, settle,
    ),
    createDraft(block),
  );
};

export { rebaseDraft };
