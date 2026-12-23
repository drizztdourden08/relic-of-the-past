/* @layer renderer-app @kind logic */
import { devMemory, devTeleport, TELEPORT_CODE } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { buttonMask } from './direction-mask';
import {
  ITEM_Y_RAM, MENU_CLOSE_FRAMES, MENU_MAX_TAPS, MENU_MOVE_FRAMES, MENU_OPEN_FRAMES, TAP_FRAMES,
} from './ground-items.constants';
import { CORE_STOPPED } from './hand-play.constants';
import type { Pad } from './hand-play.type';

const selected = (core: DevCore): number => devMemory.read(core, 'ram', ITEM_Y_RAM);

const tap = async (pad: Pad, button: string, idle: number): Promise<boolean> =>
  (await pad.hold(buttonMask(button), TAP_FRAMES)) && (await pad.hold(0, idle));

const selectItem = async (core: DevCore, pad: Pad, slot: number): Promise<string | null> => {
  if (selected(core) === slot) return null;
  if (devTeleport.playState(core).code !== TELEPORT_CODE.ok) {
    return 'the item menu only opens in normal play: call rotp_wait_until play first';
  }
  if (!(await tap(pad, 'Start', MENU_OPEN_FRAMES))) return CORE_STOPPED;
  for (let taps = 0; selected(core) !== slot && taps < MENU_MAX_TAPS; taps++) {
    if (!(await tap(pad, 'Right', MENU_MOVE_FRAMES))) return CORE_STOPPED;
  }
  const found = selected(core) === slot;
  if (!(await tap(pad, 'Start', MENU_CLOSE_FRAMES))) return CORE_STOPPED;
  devTeleport.wait(core);
  return found ? null : 'the item menu never reached that item: Link does not own it, or the menu did not open';
};

export { selectItem };
