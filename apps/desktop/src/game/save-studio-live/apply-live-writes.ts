/* @layer bridge-wasm @kind logic */
import { devMemory } from '@rotp/game-core';
import type { LiveWrite } from './live.type';
import { readLiveStatus } from './read-live-status';
import { runningModule } from './running-module';

/**
 * Sets bytes of the file in play in the running game's memory, through the developer memory tool.
 * Nothing is written unless the game is ready for it at the moment of the call. Returns null when
 * every byte went in, else the reason: the state that refuses, or the tool's own line.
 */
const applyLiveWrites = (writes: readonly LiveWrite[]): string | null => {
  const core = runningModule();
  const { state } = readLiveStatus();
  if (core === null || state !== 'ready') return state;
  try {
    writes.forEach(({ offset, after }) => devMemory.write(core, { space: 'save', address: offset }, after));
    return null;
  } catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
};

export { applyLiveWrites };
