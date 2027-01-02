/* @layer bridge-wasm @kind logic */
import { besideCells } from '../level-slope';
import { SAME_LEVEL } from './rimmed-land.constants';
import type { KnownCell } from './rimmed-land.type';

const middle = (values: readonly number[]): number => values.reduce((sum, value) => sum + value, 0) / values.length;

const rimOffsets = (cells: readonly KnownCell[], area: number, size: number): Float32Array => {
  const offsets = Float32Array.from(cells, ({ area: of, lift, mine }) => (of === area ? 0 : lift - mine)), isSeen = new Uint8Array(cells.length);
  const isOpen = (cell: number): boolean => cells[cell]?.isSolved === true, isOwn = (cell: number): boolean => cells[cell]?.area === area;
  const offsetOver = ({ lift, level }: KnownCell, own: KnownCell): number => {
    const step = Number(level) + lift - Number(own.level) - own.lift;
    return lift - own.lift - (Math.abs(step) < SAME_LEVEL ? step : 0);
  };
  const meets = cells.flatMap((known, cell) => {
    const beside = isOpen(cell) && !isOwn(cell) ? besideCells(cell, size).flatMap((next) => (isOpen(next) && isOwn(next) ? cells[next] ?? [] : [])) : [];
    return beside.length > 0 ? [{ cell, offset: middle(beside.map((own) => offsetOver(known, own))) }] : [];
  });
  const waiting = meets.slice();
  for (const { cell } of meets) isSeen[cell] = 1;
  for (const { cell, offset } of waiting) {
    offsets[cell] = offset;
    for (const next of besideCells(cell, size)) {
      if (isSeen[next] === 1 || !isOpen(next) || cells[next]?.area !== cells[cell]?.area) continue;
      isSeen[next] = 1;
      waiting.push({ cell: next, offset });
    }
  }
  return offsets;
};

export { rimOffsets };
