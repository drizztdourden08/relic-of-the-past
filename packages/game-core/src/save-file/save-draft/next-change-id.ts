/* @layer bridge-wasm @kind logic */
import type { SaveDraft } from './save-draft.type';

const nextChangeId = ({ log, undone }: SaveDraft): number => Math.max(0, ...log.map(({ id }) => id), ...undone.map(({ id }) => id)) + 1;

export { nextChangeId };
