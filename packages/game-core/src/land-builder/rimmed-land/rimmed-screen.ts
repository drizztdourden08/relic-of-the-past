/* @layer bridge-wasm @kind logic */
import type { CellBox, GroundLevel, TileRun } from '../../shadow-casting-types';
import type { GroundScreen } from '../../shadow-casting/height-scene';
import type { SideLifts } from '../level-slope';
import { RIM_TILES } from './rimmed-land.constants';
import type { LandPart, RimLook } from './rimmed-land.type';
import { rimmedGrid } from './rimmed-grid';

const rimmedScreen = (parts: readonly [LandPart, ...LandPart[]], look: RimLook, lifts: SideLifts): GroundScreen => {
  const [{ screen, pixels }] = parts, size = pixels.cols + 2 * RIM_TILES, cut = (value: number): number => Math.min(size, Math.max(0, value));
  const boxes = (name: 'bridges' | 'doorways'): CellBox[] => parts.flatMap(({ screen: own, across, down }) => (own[name] ?? []).flatMap(({ x, y, width, height }): CellBox[] => {
    const left = cut(x + across + RIM_TILES), top = cut(y + down + RIM_TILES), right = cut(x + across + RIM_TILES + width), bottom = cut(y + down + RIM_TILES + height);
    return right > left && bottom > top ? [{ x: left, y: top, width: right - left, height: bottom - top }] : [];
  }));
  const levels = parts.flatMap(({ screen: own, across, down }) => own.levels.map(({ level, runs }): GroundLevel => ({
    level,
    runs: runs.map(([row, from, to]): TileRun => [row + down + RIM_TILES, Math.max(0, from + across + RIM_TILES), Math.min(size - 1, to + across + RIM_TILES)]).filter(([row, from, to]) => row >= 0 && row < size && to >= from),
  })));
  return { ...screen, bridges: boxes('bridges'), doorways: boxes('doorways'), levels, placed: [], lamps: [], grid: rimmedGrid(parts, look, lifts) };
};

export { rimmedScreen };
