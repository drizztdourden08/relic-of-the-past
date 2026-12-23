/* @layer bridge-wasm @kind logic */
import { SLOT_OFFSETS } from './save-links.constants';

/** The save block offset of a cheat console slot number, or null for a slot the block does not hold. */
const slotOffset = (slot: number): number | null => SLOT_OFFSETS[slot] ?? null;

export { slotOffset };
