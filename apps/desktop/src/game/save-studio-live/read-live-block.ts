/* @layer bridge-wasm @kind logic */
import { SLOT_BYTES, devMemory } from '@rotp/game-core';
import { runningModule } from './running-module';

/** The block of the file in play as the running game holds it in memory, or null when it cannot be read. */
const readLiveBlock = (): Uint8Array | null => {
  const core = runningModule();
  if (core === null) return null;
  try {
    return devMemory.readRange(core, 'save', 0, SLOT_BYTES);
  } catch {
    return null;
  }
};

export { readLiveBlock };
