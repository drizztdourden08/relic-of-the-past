/* @layer bridge-wasm @kind logic */
import { cheatCategoryAllowed, devMemory } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import { cheatCategoryOf } from './cheat-category-of';
import { WRITE_CATEGORIES } from './live.constants';
import type { LiveTarget, LiveWrite } from './live.type';
import { readLiveStatus } from './read-live-status';
import { refreshHudInPlay } from './refresh-hud-in-play';
import { runningModule } from './running-module';

const writeAllowed = (core: EmscriptenModule, writes: readonly LiveWrite[]): string | null => {
  const allowed = WRITE_CATEGORIES.filter(cheatCategoryAllowed);
  const covered = writes.filter(({ offset }) => allowed.includes(cheatCategoryOf(offset)));
  covered.forEach(({ offset, after }) => devMemory.write(core, { space: 'save', address: offset }, after));
  if (covered.length > 0) refreshHudInPlay(core);
  if (covered.length === writes.length) return null;
  return allowed.includes('items') ? 'stats-off' : 'items-off';
};

const applyLiveWrites = (target: LiveTarget, writes: readonly LiveWrite[]): string | null => {
  const core = runningModule();
  const { state, profileId, slot } = readLiveStatus();
  if (core === null || state !== 'ready') return state;
  if (profileId !== target.profileId || slot !== target.slot) return 'other-file';
  try {
    return writeAllowed(core, writes);
  } catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
};

export { applyLiveWrites };
