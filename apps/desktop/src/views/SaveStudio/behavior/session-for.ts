/* @layer renderer-components @kind logic */
import { createDraft, rebaseDraft } from '@rotp/game-core';
import type { SettleLinks } from '@rotp/game-core';
import type { DraftSession, DraftSource } from './studio-tab.type';

const sameBytes = (a: Uint8Array, b: Uint8Array): boolean => a.length === b.length && a.every((byte, index) => byte === b[index]);

/** A new slot starts a new draft. The same slot with new bytes keeps its pending changes, replayed over them. */
const sessionFor = (current: DraftSession | null, source: DraftSource | null, settle: SettleLinks): DraftSession | null => {
  if (source === null) return null;
  if (current === null || current.key !== source.key) return { key: source.key, draft: createDraft(source.block) };
  if (sameBytes(current.draft.base, source.block)) return current;
  return { key: source.key, draft: rebaseDraft(current.draft, source.block, settle) };
};

export { sessionFor };
