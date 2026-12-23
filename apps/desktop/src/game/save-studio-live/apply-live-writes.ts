/* @layer bridge-wasm @kind logic */
import { cheatCategoryAllowed } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import { cheatCategoryOf } from './cheat-category-of';
import { WRITE_CATEGORIES } from './live.constants';
import type { LiveTarget, LiveWrite } from './live.type';
import { readLiveStatus } from './read-live-status';
import { refreshHudInPlay } from './refresh-hud-in-play';
import { runningModule } from './running-module';
import { writeWholeChange } from './write-whole-change';

const writeAllowed = (core: EmscriptenModule, changes: ReadonlyArray<readonly LiveWrite[]>): string | null => {
  const allowed = WRITE_CATEGORIES.filter(cheatCategoryAllowed);
  const covered = changes.filter((change) => change.every(({ offset }) => allowed.includes(cheatCategoryOf(offset))));
  covered.forEach((change) => writeWholeChange(core, change));
  if (covered.length > 0) refreshHudInPlay(core);
  if (covered.length === changes.length) return null;
  return allowed.includes('items') ? 'stats-off' : 'items-off';
};

const applyLiveWrites = (target: LiveTarget, changes: ReadonlyArray<readonly LiveWrite[]>): string | null => {
  const core = runningModule();
  const { state, profileId, slot } = readLiveStatus();
  if (core === null || state !== 'ready') return state;
  if (profileId !== target.profileId || slot !== target.slot) return 'other-file';
  try {
    return writeAllowed(core, changes);
  } catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
};

export { applyLiveWrites };
