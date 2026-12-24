/* @layer bridge-wasm @kind logic */
import type { Point } from './dev-tools.type';
import { ROOM_COL_MASK, ROOM_ROW_SHIFT, SCREEN_PX } from './overworld-screens.constants';

const roomCorner = (room: number): Point =>
  ({ x: (room & ROOM_COL_MASK) * SCREEN_PX, y: (room >> ROOM_ROW_SHIFT) * SCREEN_PX });

export { roomCorner };
