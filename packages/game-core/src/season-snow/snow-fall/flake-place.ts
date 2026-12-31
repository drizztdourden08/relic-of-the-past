/* @layer bridge-wasm @kind logic */
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import type { SnowLand } from '../snow-land';
import { HOLD } from '../snow-land';
import { isShownAt } from './is-shown-at';
import { layerAt } from './layer-at';
import { LANDS, LAYER, OUT } from './snow-fall.constants';
import type { FallFrame, Flake, FlakePlace } from './snow-fall.type';

const isOut = ({ left, top, width, height }: FallFrame, { x, y, z }: Flake): boolean =>
  x < left - OUT.beside || x > left + width + OUT.beside || z > OUT.highest || (y - z > top + height + OUT.below && z < OUT.low);

const riseIn = (land: SnowLand, col: number, row: number): number =>
  (col < 0 || row < 0 || col >= land.width || row >= land.height ? 0 : land.hold[(row * land.width + col) * HOLD.channels + HOLD.order] ?? 0);

const riseBelow = ({ scene: { land, around } }: FallFrame, col: number, row: number): number => {
  if (!around || (col >= 0 && row >= 0 && col < land.width && row < land.height)) return riseIn(land, col, row);
  const [homeX, homeY] = areaHome(land.area);
  return around.reduce((rise, other) => {
    const [x, y] = areaHome(other.area);
    return Math.max(rise, riseIn(other, col + homeX - x, row + homeY - y));
  }, 0);
};

const placeOver = (rise: number, row: number, { y, z }: Flake): FlakePlace => {
  if (row + rise > y + LANDS.behind) return z < rise - LANDS.hidden ? 'hidden' : 'seen';
  return rise > LANDS.behind && z <= rise ? 'landed' : 'seen';
};

const flakePlace = (frame: FallFrame, flake: Flake): FlakePlace => {
  const { x, y, z } = flake, { left, top } = frame, col = Math.floor(x), row = Math.floor(y - Math.max(0, z));
  if (isOut(frame, flake)) return 'out';
  if (z <= 0) return 'landed';
  if (!isShownAt(frame, col - left, row - top)) return 'hidden';
  return layerAt(frame, col - left, row - top) === LAYER.body ? 'seen' : placeOver(riseBelow(frame, col, row), row, flake);
};

export { flakePlace };
