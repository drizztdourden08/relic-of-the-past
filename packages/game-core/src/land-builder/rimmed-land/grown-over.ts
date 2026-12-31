/* @layer bridge-wasm @kind logic */
import type { GroundCell } from '@rotp/game-data';
import { GROWS_OVER, SAME_LEVEL } from './rimmed-land.constants';

interface RimCell {
  level: GroundCell;
  picture: number;
  area: number;
}

interface GrowingCell {
  cell: number;
  level: number;
  steps: number;
}

const grownOver = (cells: readonly RimCell[], size: number): GroundCell[] => {
  const levels = cells.map(({ level }) => level), waiting: GrowingCell[] = [];
  const beside = (cell: number): readonly number[] => [
    ...(cell % size > 0 ? [cell - 1] : []), ...(cell % size < size - 1 ? [cell + 1] : []), ...(cell >= size ? [cell - size] : []), ...(cell < size * (size - 1) ? [cell + size] : []),
  ];
  const open = new Set(cells.filter(({ level }) => typeof level === 'number').map(({ picture }) => picture)), isOpen = (cell: number): boolean => open.has(cells[cell]?.picture ?? 0);
  for (const [cell, own] of cells.entries()) {
    const { level } = own;
    if (typeof level !== 'number') continue;
    for (const next of beside(cell)) if (cells[next]?.area !== own.area && levels[next] === 'cliff' && isOpen(next)) waiting.push({ cell: next, level, steps: 1 });
  }
  const isByOther = (cell: number, level: number): boolean => [...beside(cell), cell - size - 1, cell - size + 1, cell + size - 1, cell + size + 1].some((next) => {
    const other = cells[next]?.level;
    return cells[next]?.area === cells[cell]?.area && typeof other === 'number' && Math.abs(other - level) > SAME_LEVEL;
  });
  for (let at = 0; at < waiting.length; at += 1) {
    const { cell, level, steps } = waiting[at] ?? { cell: -1, level: 0, steps: 0 };
    if (levels[cell] !== 'cliff' || isByOther(cell, level)) continue;
    levels[cell] = level;
    if (steps < GROWS_OVER) for (const next of beside(cell)) if (levels[next] === 'cliff' && cells[next]?.area === cells[cell]?.area && isOpen(next)) waiting.push({ cell: next, level, steps: steps + 1 });
  }
  return levels;
};

export { grownOver };
