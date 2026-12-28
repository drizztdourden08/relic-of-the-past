/* @layer renderer-widgets @kind logic */
import type { PadSlots } from '@drizztdourden08/brock-input';
import type { PadOverlayState } from '@drizztdourden08/brock-input/renderer';

const isDown = (slots: PadSlots, id: keyof PadSlots): boolean => slots[id]?.pressed === true;

const overlayStateOf = (slots: PadSlots): PadOverlayState => ({
  ...slots,
  'stick.left': { ...slots['stick.left'], pressed: isDown(slots, 'stick.left.click') },
  'stick.right': { ...slots['stick.right'], pressed: isDown(slots, 'stick.right.click') },
  'dpad.up': {
    dpad: {
      up: isDown(slots, 'dpad.up'), right: isDown(slots, 'dpad.right'),
      down: isDown(slots, 'dpad.down'), left: isDown(slots, 'dpad.left'),
    },
  },
});

export { overlayStateOf };
