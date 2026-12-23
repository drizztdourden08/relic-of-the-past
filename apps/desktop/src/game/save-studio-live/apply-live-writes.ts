/* @layer bridge-wasm @kind logic */
import { devMemory } from '@rotp/game-core';
import type { LiveTarget, LiveWrite } from './live.type';
import { readLiveStatus } from './read-live-status';
import { refreshHudInPlay } from './refresh-hud-in-play';
import { runningModule } from './running-module';

const applyLiveWrites = (target: LiveTarget, writes: readonly LiveWrite[]): string | null => {
  const core = runningModule();
  const { state, profileId, slot } = readLiveStatus();
  if (core === null || state !== 'ready') return state;
  if (profileId !== target.profileId || slot !== target.slot) return 'other-file';
  try {
    writes.forEach(({ offset, after }) => devMemory.write(core, { space: 'save', address: offset }, after));
    refreshHudInPlay(core);
    return null;
  } catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
};

export { applyLiveWrites };
