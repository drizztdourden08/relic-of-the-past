/* @layer shared-asset-extraction @kind logic */
import { paintIndexedTile } from '../../../graphics/paint-indexed-tile';
import { snesToRgba } from '../../../graphics/palette';
import { ImageBuffer } from '../../../graphics/png-writer';
import type { SpriteBuffer } from '../../../item-sprites/extract-items/extract-items.type';
import type { GbaRomReader } from '../../../rom/gba-rom';
import { ITEM_FILE_SCALE, RECOLORED_ITEMS, TILE_SIDE } from './item-picture-source.constants';
import type { ItemPicture } from './item-picture-source.type';
import { itemSheets } from './item-sheets';
import { readItemPicture } from './read-item-picture';

const paintItem = ({ colors, cells }: ItemPicture): Uint8Array => {
  const picture = new ImageBuffer(TILE_SIDE * 2, TILE_SIDE * 2);
  cells.forEach((cell, at) => {
    const inked = cell.map(color => (colors[color] === 0 ? 0 : color));
    const tile = paintIndexedTile(inked, color => snesToRgba(colors[color] ?? 0));
    picture.paste(tile, (at % 2) * TILE_SIDE, Math.floor(at / 2) * TILE_SIDE);
  });
  return new Uint8Array(picture.scale(ITEM_FILE_SCALE).toPngBuffer());
};

const extractItemFiles = (rom: GbaRomReader): SpriteBuffer[] => {
  const tiles = itemSheets(rom);
  return RECOLORED_ITEMS.flatMap(({ box, files }) => {
    const bytes = paintItem(readItemPicture(rom, tiles, box));
    return files.map(file => ({ name: `${file}.png`, bytes }));
  });
};

export { extractItemFiles };
