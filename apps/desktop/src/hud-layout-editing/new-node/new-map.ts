/* @layer renderer-components @kind logic */
import { newElement } from './new-element';
import { MAP_PLATE, MAP_SIDE, MAP_TONES } from './new-map.constants';
import type { HudElement } from '@rotp/hud';

const newMap = (): HudElement => ({
  ...newElement({ type: 'map', view: 'around', reach: { from: 'data', expr: 'minimap_reach' }, ...MAP_TONES }),
  size: { w: { px: MAP_SIDE }, h: { px: MAP_SIDE } },
  style: MAP_PLATE,
});

export { newMap };
