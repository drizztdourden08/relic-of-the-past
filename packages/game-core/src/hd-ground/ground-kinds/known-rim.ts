/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { KIND } from './ground-kinds.constants';
import type { KindsDraft, Spread } from './ground-kinds.type';

const addKnownRim = ({ around, width, height }: KindsDraft, spread: Spread, fits: Uint8Array): void => {
  if (!around) return;
  const { ground, box } = around;
  const addAt = (col: number, row: number): void => {
    const known = ground.kinds[(box.top * TILE_PX + row) * ground.width + box.left * TILE_PX + col] ?? KIND.none;
    if (fits[known]) spread.add(row * width + col);
  };
  for (let col = 0; col < width; col += 1) for (const row of [0, height - 1]) addAt(col, row);
  for (let row = 0; row < height; row += 1) for (const col of [0, width - 1]) addAt(col, row);
};

export { addKnownRim };
