/* @layer renderer-components @kind constants */
import type { HudBoxStyle, HudMapSpec } from '@rotp/hud';

const MAP_TONES: Omit<HudMapSpec, 'type' | 'view'> = {
  sign: 5,
  high: '#a8a8a8',
  mid: '#787878',
  low: '#545454',
  step: '#3c3c3c',
  unseen: '#242424',
  mark: '#ffffff',
  markEdge: '#0c130f',
  hero: '#ffe03a',
};

const PLATE_GROUND = 'rgba(10, 16, 13, 0.86)';
const PLATE_LINE = '#ffffff';

const MAP_PLATE: HudBoxStyle = { background: PLATE_GROUND, border: { width: 1, color: PLATE_LINE }, radius: 100 };

const MAP_SIDE = 48;

export { MAP_PLATE, MAP_SIDE, MAP_TONES };
