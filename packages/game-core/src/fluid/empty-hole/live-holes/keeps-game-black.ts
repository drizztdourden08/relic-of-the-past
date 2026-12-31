/* @layer bridge-wasm @kind logic */
import { HIDDEN_FLOOR_ROOMS } from './live-holes.constants';
import type { HoleRoomLight } from './live-holes.type';

const keepsGameBlack = ({ index, isDark }: HoleRoomLight): boolean => isDark || HIDDEN_FLOOR_ROOMS.has(index);

export { keepsGameBlack };
