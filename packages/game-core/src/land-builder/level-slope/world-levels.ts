/* @layer bridge-wasm @kind logic */
import { levelMeetsOf } from '@rotp/game-data';
import type { BorderFit } from '@rotp/game-data';
import { borderCellsOf, joinedLevelsOf } from '@rotp/game-data/light-data';
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { AREAS_IN_WORLD, MOST_STEP, WORLD_TILES } from './level-slope.constants';
import type { WorldLevels } from './level-slope.type';

const layArea = ({ levels, toRight, toBelow }: WorldLevels, area: number): void => {
  const known = joinedLevelsOf(area), [left, top] = areaHome(area);
  if (!known) return;
  const { size, cells } = known;
  for (const [cell, level] of cells.entries()) {
    const col = cell % size, row = Math.floor(cell / size), at = (top / TILE_PX + row) * WORLD_TILES + left / TILE_PX + col;
    levels[at] = typeof level === 'number' ? level : NaN;
    if (col < size - 1 && typeof level === 'number' && typeof cells[cell + 1] === 'number') toRight[at] = 0;
    if (row < size - 1 && typeof level === 'number' && typeof cells[cell + size] === 'number') toBelow[at] = 0;
  }
};

const borderCells = ({ from, to, side, meets }: BorderFit): readonly number[] => {
  const [fromX, fromY] = areaHome(from), [toX, toY] = areaHome(to), isRight = side === 'right';
  const line = (isRight ? toX : toY) / TILE_PX - 1, start = (isRight ? Math.max(fromY, toY) : Math.max(fromX, toX)) / TILE_PX;
  const cellAt = (along: number): number => (isRight ? along * WORLD_TILES + line : line * WORLD_TILES + along);
  return meets.flatMap(([first, last]) => Array.from({ length: last - first + 1 }, (_, at) => cellAt(start + first + at)));
};

const openBorder = ({ levels, toRight, toBelow }: WorldLevels, fit: BorderFit): void => {
  const [links, step] = fit.side === 'right' ? [toRight, 1] : [toBelow, WORLD_TILES];
  for (const at of borderCells(fit)) {
    const rise = (levels[at + step] ?? NaN) - (levels[at] ?? NaN);
    if (Math.abs(rise) <= MOST_STEP) links[at] = rise;
  }
};

const joinOpened = ({ levels, toRight, toBelow }: WorldLevels, area: number): void => {
  const size = joinedLevelsOf(area)?.size ?? 0, [left, top] = areaHome(area);
  const join = (links: Float32Array, at: number, step: number): void => {
    const rise = (levels[at + step] ?? NaN) - (levels[at] ?? NaN);
    if (Math.abs(rise) <= MOST_STEP) links[at] = rise;
  };
  for (const cell of borderCellsOf(area).open) {
    const col = left / TILE_PX + (cell % size), at = (top / TILE_PX + Math.floor(cell / size)) * WORLD_TILES + col;
    if (col < WORLD_TILES - 1) join(toRight, at, 1);
    if (col > 0) join(toRight, at - 1, 1);
    join(toBelow, at, WORLD_TILES);
    join(toBelow, at - WORLD_TILES, WORLD_TILES);
  }
};

const worldLevels = (first: number): WorldLevels => {
  const closed = (): Float32Array => new Float32Array(WORLD_TILES * WORLD_TILES).fill(NaN), world: WorldLevels = { levels: closed(), toRight: closed(), toBelow: closed() };
  const areas = Array.from({ length: AREAS_IN_WORLD }, (_, at) => first + at);
  for (const area of areas) layArea(world, area);
  for (const area of areas) for (const fit of levelMeetsOf(area)) if (fit.from === area) openBorder(world, fit);
  for (const area of areas) joinOpened(world, area);
  return world;
};

export { worldLevels };
