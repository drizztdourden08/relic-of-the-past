/* @layer shared-input @kind logic */
import type { FunctionMask } from './function-mask.type';

const withoutMask = (from: FunctionMask, taken: FunctionMask): FunctionMask => ({
  dpad: from.dpad & ~taken.dpad,
  pause: from.pause && !taken.pause,
  map: from.map && !taken.map,
  menu: {
    confirm: from.menu.confirm && !taken.menu.confirm,
    cancel: from.menu.cancel && !taken.menu.cancel,
    prevScreen: from.menu.prevScreen && !taken.menu.prevScreen,
    nextScreen: from.menu.nextScreen && !taken.menu.nextScreen,
  },
  slots: from.slots.filter(slot => !taken.slots.includes(slot)),
});

export { withoutMask };
