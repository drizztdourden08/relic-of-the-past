/* @layer shared-together @kind logic */
import { TILE_RANGES, TILE_STEP, TILES_AT } from './pose.constants';

const readTiles = (view: DataView): number[] | null => {
  const tiles = TILE_RANGES.map((_, i) => view.getUint16(TILES_AT + i * 2, true));
  const fits = TILE_RANGES.every(({ first, last }, i) => {
    const tile = tiles[i] ?? -1;
    return tile >= first && tile <= last && tile % TILE_STEP === 0;
  });
  return fits ? tiles : null;
};

export { readTiles };
