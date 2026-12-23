/* @layer bridge-wasm @kind logic */
import { devMemory } from '@rotp/game-core';
import type { LiveWrite } from './live.type';
import { readLiveStatus } from './read-live-status';
import { runningModule } from './running-module';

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
