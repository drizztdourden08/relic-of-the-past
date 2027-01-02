/* @layer bridge-wasm @kind logic */
import type { CellBox, GroundLevel, TileRun } from '../../shadow-casting-types';
import type { GroundScreen } from '../../shadow-casting/height-scene';
import type { WideLevels } from '../level-slope';
import { RIM_TILES } from './rimmed-land.constants';
import type { LandPart } from './rimmed-land.type';

const rimmedScreen = (parts: readonly [LandPart, ...LandPart[]], grid: WideLevels | undefined): GroundScreen => {
  const [{ screen, pixels }] = parts, size = pixels.cols + 2 * RIM_TILES, cut = (value: number): number => Math.min(size, Math.max(0, value));
  const boxes = (name: 'bridges' | 'doorways'): CellBox[] => parts.flatMap(({ screen: own, across, down }) => (own[name] ?? []).flatMap(({ x, y, width, height }): CellBox[] => {
    const left = cut(x + across + RIM_TILES), top = cut(y + down + RIM_TILES), right = cut(x + across + RIM_TILES + width), bottom = cut(y + down + RIM_TILES + height);
    return right > left && bottom > top ? [{ x: left, y: top, width: right - left, height: bottom - top }] : [];
  }));
  const stairs = (screen.stairs ?? []).map((box) => ({ ...box, x: box.x + RIM_TILES, y: box.y + RIM_TILES }));
  const levels = parts.flatMap(({ screen: own, across, down }) => own.levels.map(({ level, runs }): GroundLevel => ({
    level,
    runs: runs.map(([row, from, to]): TileRun => [row + down + RIM_TILES, Math.max(0, from + across + RIM_TILES), Math.min(size - 1, to + across + RIM_TILES)]).filter(([row, from, to]) => row >= 0 && row < size && to >= from),
  })));
  return { ...screen, bridges: boxes('bridges'), doorways: boxes('doorways'), stairs, levels, placed: [], lamps: [], ...(grid ? { grid: { size: grid.size, base: 0, cells: [...grid.cells] }, lifts: grid.lifts } : {}) };
};

export { rimmedScreen };
