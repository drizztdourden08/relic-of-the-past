/* @layer bridge-wasm @kind logic */
import type { SaveDraft } from './save-draft.type';

const undoChange = (draft: SaveDraft): SaveDraft => {
  const last = draft.log.at(-1);
  if (!last) return draft;
  const block = draft.block.slice();
  for (const { offset, before } of [...last.writes, ...last.linked].reverse()) block[offset] = before;
  return { base: draft.base, block, log: draft.log.slice(0, -1), undone: [...draft.undone, last] };
};

export { undoChange };
