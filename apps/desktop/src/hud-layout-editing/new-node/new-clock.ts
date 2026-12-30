/* @layer renderer-components @kind logic */
import { newElement } from './new-element';
import { CLOCK_PAINTS, CLOCK_PLATE, CLOCK_SIDE } from './new-clock.constants';
import type { HudElement } from '@rotp/hud';

const newClock = (): HudElement => ({
  ...newElement({ type: 'clock', look: 'dial', ...CLOCK_PAINTS }),
  size: { w: { px: CLOCK_SIDE }, h: { px: CLOCK_SIDE } },
  style: CLOCK_PLATE,
  visible: { from: 'data', expr: 'day_clock == 1' },
});

export { newClock };
