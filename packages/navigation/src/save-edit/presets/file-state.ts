/* @layer bridge-wasm @kind logic */
import { blockCompletedChecks, blockInventory } from '../writers';
import type { FileState } from './preset.type';

/** What a block holds, read by the tracker's own rules. */
const fileState = (block: Uint8Array): FileState => ({ inventory: blockInventory(block), completed: blockCompletedChecks(block) });

export { fileState };
