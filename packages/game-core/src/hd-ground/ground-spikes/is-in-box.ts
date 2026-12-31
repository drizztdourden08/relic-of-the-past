/* @layer bridge-wasm @kind logic */
import type { TileBox } from './ground-spikes.type';

const isInBox = ({ left, top, right, bottom }: TileBox, cell: number, cols: number): boolean => {
  const x = cell % cols, y = Math.floor(cell / cols);
  return x >= left && x < right && y >= top && y < bottom;
};

export { isInBox };
