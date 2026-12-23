/* @layer shared-input @kind logic */
import type { FunctionMask } from './function-mask.type';

const sharedMask = (a: FunctionMask, b: FunctionMask): FunctionMask => ({
  dpad: a.dpad & b.dpad,
  pause: a.pause && b.pause,
  map: a.map && b.map,
  menu: {
    confirm: a.menu.confirm && b.menu.confirm,
    cancel: a.menu.cancel && b.menu.cancel,
    prevScreen: a.menu.prevScreen && b.menu.prevScreen,
    nextScreen: a.menu.nextScreen && b.menu.nextScreen,
  },
  slots: a.slots.filter(slot => b.slots.includes(slot)),
});

export { sharedMask };
