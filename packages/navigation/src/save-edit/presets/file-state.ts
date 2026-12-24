/* @layer bridge-wasm @kind logic */
import { blockCompletedChecks, blockInventory } from '../writers';
import type { FileState } from '../writers';

const fileState = (block: Uint8Array): FileState => ({ inventory: blockInventory(block), completed: blockCompletedChecks(block) });

export { fileState };
