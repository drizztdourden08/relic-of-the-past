/* @layer bridge-wasm @kind logic */
import { applyChange } from './apply-change';
import { createDraft } from './create-draft';
import { NO_LINKS } from './save-draft.constants';
import type { SaveDraft, SettleLinks } from './save-draft.type';

/** Replays the change log over a new base block, so pending changes outlive a direct write to the file. */
const rebaseDraft = (draft: SaveDraft, block: Uint8Array, settle: SettleLinks = NO_LINKS): SaveDraft => draft.log.reduce(
  (next, { cause, labelKey, labelArgs, fieldId, writes }) => applyChange(next, { cause, labelKey, labelArgs, fieldId, writes }, settle),
  createDraft(block),
);

export { rebaseDraft };
