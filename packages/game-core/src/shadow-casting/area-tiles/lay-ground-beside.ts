/* @layer bridge-wasm @kind logic */
import type { AreaPixels, AreaTiles } from './area-tiles.type';
import { groundBeside } from './ground-beside';

const layGroundBeside = (tiles: AreaTiles, out: AreaPixels): void => {
  const { cells, sourceOf, lay } = groundBeside(tiles, out);
  for (const { cell, from } of cells.map((at) => ({ cell: at, from: sourceOf(at) }))) if (from !== null) lay({ cell, from });
};

export { layGroundBeside };
