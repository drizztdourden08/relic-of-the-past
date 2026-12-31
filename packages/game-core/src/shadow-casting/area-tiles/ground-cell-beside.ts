/* @layer bridge-wasm @kind logic */
import { GROUND_PATTERN, GROUND_REACH, GROUND_VOTES } from './area-tiles.constants';
import type { GroundCells } from './area-tiles.type';

const commonest = (cells: readonly number[], pictureOf: (cell: number) => number): number | null => {
  const counts = new Map<number, number>();
  for (const cell of cells) counts.set(pictureOf(cell), (counts.get(pictureOf(cell)) ?? 0) + 1);
  const most = Math.max(...counts.values());
  return cells.find((cell) => counts.get(pictureOf(cell)) === most) ?? null;
};

const groundCellBeside = ({ cols, rows, isGround, pictureOf, likeness }: GroundCells, cell: number): number | null => {
  const col = cell % cols, row = Math.floor(cell / cols), found: { at: number; far: number; like: number }[] = [];
  for (let down = -GROUND_REACH; down <= GROUND_REACH; down += GROUND_PATTERN) {
    for (let across = -GROUND_REACH; across <= GROUND_REACH; across += GROUND_PATTERN) {
      const x = col + across, y = row + down, at = y * cols + x;
      if (x >= 0 && x < cols && y >= 0 && y < rows && isGround(at)) found.push({ at, far: across ** 2 + down ** 2, like: likeness(at) });
    }
  }
  const most = Math.max(0, ...found.map(({ like }) => like));
  if (most === 0) return null;
  const near = found.filter(({ like }) => like === most).sort((one, two) => one.far - two.far || one.at - two.at).slice(0, GROUND_VOTES);
  return commonest(near.map(({ at }) => at), pictureOf);
};

export { groundCellBeside };
