/* @layer bridge-wasm @kind logic */
import type { SaveDraft } from './save-draft.type';

const redoChange = (draft: SaveDraft): SaveDraft => {
  const next = draft.undone.at(-1);
  if (!next) return draft;
  const block = draft.block.slice();
  for (const { offset, after } of [...next.writes, ...next.linked]) block[offset] = after;
  return { base: draft.base, block, log: [...draft.log, next], undone: draft.undone.slice(0, -1) };
};

export { redoChange };
