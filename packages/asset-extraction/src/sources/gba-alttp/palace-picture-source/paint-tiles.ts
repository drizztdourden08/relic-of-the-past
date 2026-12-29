/* @layer shared-asset-extraction @kind logic */
import { itemAt } from '../../../checked-read';
import { snesToRgba } from '../../../graphics/palette';
import { paintIndexedTile } from '../../../graphics/paint-indexed-tile';
import { ImageBuffer } from '../../../graphics/png-writer';
import { PICTURE_TILE_SIDE } from './palace-picture-source.constants';

const paintTiles = (tiles: readonly Uint8Array[], columns: number, colours: readonly number[]): ImageBuffer => {
  const rows = Math.ceil(tiles.length / columns);
  const picture = new ImageBuffer(columns * PICTURE_TILE_SIDE, rows * PICTURE_TILE_SIDE);
  tiles.forEach((tile, at) => {
    const painted = paintIndexedTile(tile, (index) => snesToRgba(itemAt(colours, index, 'Palace picture colour')));
    picture.paste(painted, at % columns * PICTURE_TILE_SIDE, Math.floor(at / columns) * PICTURE_TILE_SIDE);
  });
  return picture;
};

export { paintTiles };
