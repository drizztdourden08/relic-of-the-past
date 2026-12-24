/* @layer renderer-app @kind logic */
import { buttonMask } from './direction-mask';
import { CORE_STOPPED } from './hand-play.constants';
import type { Pad } from './hand-play.type';
import { MENU_POLL_FRAMES, MENU_RELEASE_FRAMES, MENU_TAP_FRAMES, MENU_WAIT_FRAMES } from './item-menu.constants';

const hold = async (pad: Pad, mask: number, frames: number): Promise<void> => {
  if (!(await pad.hold(mask, frames))) throw new Error(CORE_STOPPED);
};

const menuPad = {
  tap: async (pad: Pad, button: string): Promise<void> => {
    await hold(pad, 0, MENU_RELEASE_FRAMES);
    await hold(pad, buttonMask(button), MENU_TAP_FRAMES);
    await hold(pad, 0, MENU_RELEASE_FRAMES);
  },

  waitFor: async (pad: Pad, holds: () => boolean): Promise<boolean> => {
    for (let frames = 0; !holds() && frames < MENU_WAIT_FRAMES; frames += MENU_POLL_FRAMES) {
      await hold(pad, 0, MENU_POLL_FRAMES);
    }
    return holds();
  },
};

export { menuPad };
