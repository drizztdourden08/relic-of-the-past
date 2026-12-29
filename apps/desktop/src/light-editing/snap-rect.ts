/* @layer renderer-app @kind logic */
import { TILE } from './light-editing.constants';
import type { PixelRect } from './light-editing.type';

const snapRect = (from: { x: number; y: number }, to: { x: number; y: number }, limit: { width: number; height: number }): PixelRect => {
  const low = (a: number, b: number): number => Math.max(0, Math.floor(Math.min(a, b) / TILE) * TILE);
  const x = low(from.x, to.x), y = low(from.y, to.y);
  const right = Math.min(limit.width, Math.floor(Math.max(from.x, to.x) / TILE) * TILE + TILE);
  const bottom = Math.min(limit.height, Math.floor(Math.max(from.y, to.y) / TILE) * TILE + TILE);
  return { x, y, width: right - x, height: bottom - y };
};

export { snapRect };
