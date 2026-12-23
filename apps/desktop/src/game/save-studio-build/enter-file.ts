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

const reachPlay = (core: DevCore): boolean => {
  for (let round = 0; round < CONFIRM_ROUNDS; round += 1) {
    const { code } = devTeleport.wait(core, PLAY_WAIT_FRAMES);
    if (code === TELEPORT_CODE.ok) return true;
    if (code === TELEPORT_CODE.gateClosed || code === TELEPORT_CODE.linkDead) return false;
    confirm(core);
  }
  return false;
};

const enterFile = (core: DevCore, slot: SramSlot): ManualSaveFailure | null => {
  devTeleport.runFrames(core, BOOT_FRAMES);
  const entered = core.ccall('WasmSaveStudioEnterFile', 'number', ['number'], [slot]);
  if (entered === ENTER_FILE_EMPTY) return 'empty-file';
  if (entered !== 0) return 'core-failed';
  return reachPlay(core) ? null : 'never-in-play';
};

export { enterFile };
