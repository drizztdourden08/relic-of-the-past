/* @layer bridge-wasm @kind logic */
import { KIND, TILE_PX } from '../rain-ground/rain-ground.constants';
import { bareness } from './bareness';
import { COLOR_CHANNELS, LEAST_BARE } from './puddles.constants';
import type { Land } from './puddles.type';

const holdsWater = ({ standing, ground }: Land, x: number, y: number): boolean => {
  const { width, height, rise, colors } = standing;
  if (x < 0 || y < 0 || x >= width || y >= height) return false;
  const pixel = y * width + x, color = pixel * COLOR_CHANNELS;
  const isOpen = ground.cells[Math.floor(y / TILE_PX) * ground.cols + Math.floor(x / TILE_PX)] === KIND.open;
  const isBlue = (colors[color + 2] ?? 0) > (colors[color] ?? 0);
  return isOpen && rise[pixel] === 0 && !isBlue && bareness(standing, x, y) > LEAST_BARE;
};

export { holdsWater };
