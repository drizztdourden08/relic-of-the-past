/* @layer bridge-wasm @kind logic */
import { KIND, TILE_PX } from '../rain-ground/rain-ground.constants';
import type { Land } from './puddles.type';

const isOpenAt = ({ standing: { width, height }, ground }: Land, x: number, y: number): boolean => {
  if (x < 0 || y < 0 || x >= width || y >= height) return false;
  return ground.cells[Math.floor(y / TILE_PX) * ground.cols + Math.floor(x / TILE_PX)] === KIND.open;
};

export { isOpenAt };
