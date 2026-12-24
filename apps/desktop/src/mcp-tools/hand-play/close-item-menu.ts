/* @layer renderer-app @kind logic */
import { devTeleport, TELEPORT_CODE } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import type { Pad } from './hand-play.type';
import { itemMenuState } from './item-menu-state';
import { MENU_CLOSE_TRIES } from './item-menu.constants';
import { menuPad } from './menu-pad';

const closeItemMenu = async (core: DevCore, pad: Pad): Promise<boolean> => {
  for (let tries = 0; itemMenuState.isUp(core) && tries < MENU_CLOSE_TRIES; tries++) {
    await menuPad.waitFor(pad, () => itemMenuState.takesInput(core));
    await menuPad.tap(pad, 'Start');
    await menuPad.waitFor(pad, () => !itemMenuState.isUp(core));
  }
  return menuPad.waitFor(pad, () => devTeleport.playState(core).code === TELEPORT_CODE.ok);
};

export { closeItemMenu };
