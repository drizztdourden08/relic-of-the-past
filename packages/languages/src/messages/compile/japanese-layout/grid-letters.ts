/* @layer shared-game @kind logic */
import type { GridLetter, SetCell } from './japanese-layout.type';
import { BLOCK_COLUMNS, BLOCK_ROWS, BLOCK_STARTS, GRID_COLUMNS } from './name-grid.constants';

const blocksOf = (cells: readonly SetCell[]): number[][] => {
  const used = Array.from({ length: GRID_COLUMNS }, (_, column) => cells.some((cell) => cell.kind === 'letter' && cell.column === column));
  return used.reduce<number[][]>((blocks, isUsed, column) => {
    if (!isUsed) return blocks;
    const last = blocks.at(-1);
    if (last && last.at(-1) === column - 1) last.push(column);
    else blocks.push([column]);
    return blocks;
  }, []);
};

const fourBlocks = (blocks: readonly number[][]): number[][] => {
  const most = BLOCK_STARTS.length;
  if (blocks.length <= most) return [...blocks];
  return [...blocks.slice(0, most - 2), blocks.slice(most - 2, -1).flat(), blocks.at(-1) ?? []];
};

const gridLetters = (cells: readonly SetCell[]): GridLetter[] => fourBlocks(blocksOf(cells)).flatMap((columns, block) => {
  const tiles = cells.filter(({ kind, column }) => kind === 'letter' && columns.includes(column))
    .sort((a, b) => a.row - b.row || a.column - b.column).map(({ tile }) => tile);
  const own = [...new Set(tiles)].slice(0, BLOCK_COLUMNS * BLOCK_ROWS);
  const start = BLOCK_STARTS[block] ?? 0;
  return own.map((tile, i) => ({ tile, row: Math.floor(i / BLOCK_COLUMNS), column: start + (i % BLOCK_COLUMNS) }));
});

export { gridLetters };
