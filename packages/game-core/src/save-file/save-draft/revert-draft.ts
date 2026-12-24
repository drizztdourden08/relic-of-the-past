/* @layer bridge-wasm @kind logic */
import type { SaveDraft } from './save-draft.type';

const revertDraft = ({ base }: SaveDraft): SaveDraft => ({ base, block: base.slice(), log: [], undone: [] });

export { revertDraft };
