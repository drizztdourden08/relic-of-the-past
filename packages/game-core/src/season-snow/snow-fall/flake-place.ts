/* @layer bridge-wasm @kind logic */
import { HOLD } from '../snow-land';
import { layerAt } from './layer-at';
import { LANDS, LAYER, OUT } from './snow-fall.constants';
import type { FallFrame, Flake } from './snow-fall.type';

type FlakePlace = 'out' | 'landed' | 'hidden' | 'seen';

const flakePlace = (frame: FallFrame, { x, y, z }: Flake): FlakePlace => {
  const { scene: { land }, left, top, width, height } = frame, col = Math.floor(x), row = Math.floor(y - Math.max(0, z)), across = col - left, down = row - top;
  if (x < left - OUT.beside || x > left + width + OUT.beside || z > OUT.highest || (y - z > top + height + OUT.below && z < OUT.low)) return 'out';
  if (z <= 0) return 'landed';
  if (across < 0 || down < 0 || across >= width || down >= height) return 'hidden';
  const layer = layerAt(frame, across, down);
  if (layer === LAYER.hud || layer === LAYER.gap) return 'hidden';
  if (layer === LAYER.body || col < 0 || row < 0 || col >= land.width || row >= land.height) return 'seen';
  const rise = land.hold[(row * land.width + col) * HOLD.channels + HOLD.order] ?? 0;
  if (row + rise > y + LANDS.behind) return z < rise - LANDS.hidden ? 'hidden' : 'seen';
  return rise > LANDS.behind && z <= rise ? 'landed' : 'seen';
};

export { flakePlace };
