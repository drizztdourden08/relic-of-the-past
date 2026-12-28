/* @layer shared-asset-extraction @kind logic */
import { itemAt } from '../../../checked-read';
import { snesToRgba } from '../../../graphics/palette';
import { paintIndexedTile } from '../../../graphics/paint-indexed-tile';
import { ImageBuffer } from '../../../graphics/png-writer';

const TILE_SIDE = 8;

const paintTiles = (tiles: readonly Uint8Array[], columns: number, colours: readonly number[]): ImageBuffer => {
  const rows = Math.ceil(tiles.length / columns);
  const picture = new ImageBuffer(columns * TILE_SIDE, rows * TILE_SIDE);
  tiles.forEach((tile, at) => {
    const painted = paintIndexedTile(tile, (index) => snesToRgba(itemAt(colours, index, 'Palace picture colour')));
    picture.paste(painted, at % columns * TILE_SIDE, Math.floor(at / columns) * TILE_SIDE);
  });
  return picture;
};

export { paintTiles };
