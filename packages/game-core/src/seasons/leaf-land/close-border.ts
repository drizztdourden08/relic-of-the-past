/* @layer bridge-wasm @kind logic */
import { BORDER_PX } from './leaf-land.constants';
import type { LeafLand } from './leaf-land.type';

const inside = (at: number, size: number): number => Math.min(size - 1 - BORDER_PX, Math.max(BORDER_PX, at));

const borderCells = (width: number, height: number): number[] => Array.from({ length: BORDER_PX }, (_, step) => step).flatMap((step) => [
  ...Array.from({ length: width }, (_, x) => [step * width + x, (height - 1 - step) * width + x]).flat(),
  ...Array.from({ length: height }, (_, y) => [y * width + step, y * width + width - 1 - step]).flat(),
]);

const closeBorder = ({ solid, over, foot, ground }: Pick<LeafLand, 'solid' | 'over' | 'foot' | 'ground'>, width: number, height: number): void => {
  for (const cell of borderCells(width, height)) {
    const from = inside(Math.floor(cell / width), height) * width + inside(cell % width, width);
    if ((solid[cell] ?? 0) > 0 || (solid[from] ?? 0) === 0) continue;
    for (const part of [solid, over, foot, ground]) part[cell] = part[from] ?? 0;
  }
};

export { closeBorder };
