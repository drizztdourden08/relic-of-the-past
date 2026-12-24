/* @layer renderer-components @kind logic */
import { BAR_FILL, BAR_TRACK } from './new-bar.constants';
import { newElement } from './new-element';
import type { HudElement } from '@rotp/hud';

const newBar = (): HudElement => ({
  ...newElement({
    type: 'bar',
    value: { from: 'data', expr: 'life_current' },
    max: { from: 'data', expr: 'life_max' },
    fill: BAR_FILL,
    track: BAR_TRACK,
  }),
  size: { w: { px: 96 }, h: { px: 8 } },
});

export { newBar };
