/* @layer renderer-hud @kind constants */
import type { HudShapeColors } from '@rotp/hud';
import { MAGIC_FRAME_COLOR, MAGIC_GREEN } from '../HudMagicBar/HudMagicBar.constants';

const HEART_UNITS = 8;
const FULL_THRESHOLD = 5;
const QUARTER = 4;

const MAGIC_TRACK = 'rgb(16 16 16 / 45%)';

const PLAIN_BAR_COLORS: HudShapeColors = { fill: MAGIC_GREEN, empty: MAGIC_TRACK, rim: MAGIC_FRAME_COLOR };

export { FULL_THRESHOLD, HEART_UNITS, MAGIC_TRACK, PLAIN_BAR_COLORS, QUARTER };
