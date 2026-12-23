/* @layer bridge-wasm @kind logic */
import { SLOT_OFFSETS } from './save-links.constants';

const slotOffset = (slot: number): number | null => SLOT_OFFSETS[slot] ?? null;

export { slotOffset };
