/* @layer bridge-wasm @kind logic */
import { colorsOf } from './colors-of';
import { ROOM_WALL_RAMP, WALL_STEPS, WALL_TONE_STEP } from './ground-renderer.constants';
import type { FiveBitColor } from './ground-renderer.type';
import { rampTones } from './ramp-tones';

const roomWallTones = (palette: Uint16Array): FiveBitColor[] => rampTones(colorsOf(palette, ROOM_WALL_RAMP), WALL_STEPS, WALL_TONE_STEP);

export { roomWallTones };
