/* @layer bridge-wasm @kind logic */
import { TELEPORT_CODE, cheatCategoryAllowed, devTeleport, getProfileId } from '@rotp/game-core';
import type { SramSlot } from '@rotp/game-core';
import { fileInPlay } from './file-in-play';
import { CHEAT_CATEGORIES, NO_GAME, WRITE_CATEGORIES } from './live.constants';
import type { LiveState, LiveStatus } from './live.type';
import { runningModule } from './running-module';

const stateOf = (code: number, slot: SramSlot | null): LiveState => {
  if (code === TELEPORT_CODE.gateClosed) return 'tools-off';
  if (!CHEAT_CATEGORIES.some(cheatCategoryAllowed)) return 'cheats-off';
  if (!WRITE_CATEGORIES.some(cheatCategoryAllowed)) return 'values-off';
  return code === TELEPORT_CODE.noGame || slot === null ? 'not-in-play' : 'ready';
};

const readLiveStatus = (): LiveStatus => {
  const core = runningModule();
  if (core === null) return NO_GAME;
  const slot = fileInPlay();
  return { state: stateOf(devTeleport.playState(core).code, slot), profileId: getProfileId(), slot };
};

export { readLiveStatus };
