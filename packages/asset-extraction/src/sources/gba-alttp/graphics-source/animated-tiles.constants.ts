/* @layer shared-asset-extraction @kind constants */
import { ANIMATED_SLOT_6_SHEET, ANIMATED_SLOT_7_SHEET } from './graphics-source.constants';

const ANIMATED_FRAMES = 3;

const ANIMATED_WINDOW_BYTES = 0x200;

const CONVEYOR_ROOM_SHEET = 0x0827772c;

const ANIMATED_SETS: readonly (readonly number[])[] = [
  [ANIMATED_SLOT_6_SHEET, ANIMATED_SLOT_7_SHEET],
  [CONVEYOR_ROOM_SHEET, ANIMATED_SLOT_7_SHEET],
];

export { ANIMATED_FRAMES, ANIMATED_SETS, ANIMATED_WINDOW_BYTES };
