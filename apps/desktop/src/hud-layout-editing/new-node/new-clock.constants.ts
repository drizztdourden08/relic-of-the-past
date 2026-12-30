/* @layer renderer-components @kind constants */
import type { HudBoxStyle, HudClockSpec } from '@rotp/hud';

const CLOCK_PAINTS: Omit<HudClockSpec, 'type' | 'look'> = {
  day: '#ffffff', dusk: '#f08038', night: '#5a6478', sun: '#f5ee8c', moon: '#dfe6f2', line: '#f5ee8c',
};

const PLATE_GROUND = 'rgba(10, 16, 13, 0.86)';

const CLOCK_PLATE: HudBoxStyle = { background: PLATE_GROUND, radius: 100 };

const CLOCK_SIDE = 15;

export { CLOCK_PAINTS, CLOCK_PLATE, CLOCK_SIDE };
