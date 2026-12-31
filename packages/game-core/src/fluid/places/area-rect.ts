/* @layer bridge-wasm @kind logic */
import { LARGE_AREAS, ROOM_PLACES, ROOMS_ACROSS, SCREEN, SCREENS_ACROSS, WORLD_BIT } from './places.constants';
import type { Rect } from './places.type';

const roomRect = (room: number): Rect =>
  ({ x: (room % ROOMS_ACROSS) * SCREEN, y: Math.floor(room / ROOMS_ACROSS) * SCREEN, width: SCREEN, height: SCREEN });

const areaRect = (place: number): Rect => {
  if (place >= ROOM_PLACES) return roomRect(place - ROOM_PLACES);
  const screen = place & (WORLD_BIT - 1), size = LARGE_AREAS.has(screen) ? 2 * SCREEN : SCREEN;
  return { x: (screen % SCREENS_ACROSS) * SCREEN, y: Math.floor(screen / SCREENS_ACROSS) * SCREEN, width: size, height: size };
};

export { areaRect };
