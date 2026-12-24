/* @layer bridge-wasm @kind logic */
import { HITBOX_TOP_PX } from './dev-tools.constants';
import type { Point } from './dev-tools.type';
import type { ScreenAim } from './overworld-place.type';
import { overworldScreenOf } from './overworld-screen-of';
import { SCREEN_PX } from './overworld-screens.constants';
import { screenLabel } from './screen-label';

const fitsScreen = ({ x, y }: Point): boolean => x >= 0 && y >= 0 && x < SCREEN_PX && y < SCREEN_PX;

const screenRefusal = ({ target: { quarter }, at, inWorld }: ScreenAim): string | null => {
  if (quarter === null || !at) return null;
  if (!inWorld) {
    return fitsScreen(at)
      ? null
      : `x and y run from 0 to ${SCREEN_PX - 1} px on one screen: name the neighbour screen for a spot beyond it`;
  }
  const wanted = overworldScreenOf(at, quarter);
  const feet = overworldScreenOf({ x: at.x, y: at.y + HITBOX_TOP_PX }, quarter);
  return [wanted, feet].includes(quarter)
    ? null
    : `the world position is on ${screenLabel(wanted)}, not on ${screenLabel(quarter)}`;
};

export { screenRefusal };
