/* @layer bridge-wasm @kind logic */
import type { SaveDraft } from './save-draft.type';

const createDraft = (block: Uint8Array): SaveDraft => ({ base: block.slice(), block: block.slice(), log: [], undone: [] });

export { createDraft };
