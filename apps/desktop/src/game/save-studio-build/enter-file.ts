/* @layer bridge-wasm @kind logic */
import { TELEPORT_CODE, devTeleport } from '@rotp/game-core';
import type { DevCore, SramSlot } from '@rotp/game-core';
import {
  BOOT_FRAMES, CONFIRM_HELD_FRAMES, CONFIRM_INPUT, CONFIRM_RELEASED_FRAMES, CONFIRM_ROUNDS, ENTER_FILE_EMPTY,
  PLAY_WAIT_FRAMES,
} from './build.constants';
import type { ManualSaveFailure } from './build.type';

const confirm = (core: DevCore): void => {
  devTeleport.runFrames(core, CONFIRM_HELD_FRAMES, CONFIRM_INPUT);
  devTeleport.runFrames(core, CONFIRM_RELEASED_FRAMES);
};

/**
 * Waits for normal play. A load ends without input; the start place prompt and a dialogue
 * the load opened each take a confirm press, so one is pressed whenever frames alone leave
 * the game outside normal play.
 */
const reachPlay = (core: DevCore): boolean => {
  for (let round = 0; round < CONFIRM_ROUNDS; round += 1) {
    const { code } = devTeleport.wait(core, PLAY_WAIT_FRAMES);
    if (code === TELEPORT_CODE.ok) return true;
    if (code === TELEPORT_CODE.gateClosed || code === TELEPORT_CODE.linkDead) return false;
    confirm(core);
  }
  return false;
};

/**
 * Puts file `slot` of the core's battery file in play, the way a confirm on the file select
 * screen does. The first frames let the core clear its memory before the file is copied in.
 */
const enterFile = (core: DevCore, slot: SramSlot): ManualSaveFailure | null => {
  devTeleport.runFrames(core, BOOT_FRAMES);
  const entered = core.ccall('WasmSaveStudioEnterFile', 'number', ['number'], [slot]);
  if (entered === ENTER_FILE_EMPTY) return 'empty-file';
  if (entered !== 0) return 'core-failed';
  return reachPlay(core) ? null : 'never-in-play';
};

export { enterFile };
