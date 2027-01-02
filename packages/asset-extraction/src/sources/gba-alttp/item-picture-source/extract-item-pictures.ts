/* @layer shared-asset-extraction @kind logic */
import { encodeSnesPlanar4bppTile } from '../../../graphics/gba-native';
import type { GbaRomReader } from '../../../rom/gba-rom';
import { RECOLORED_ITEMS } from './item-picture-source.constants';
import { itemSheets } from './item-sheets';
import { readItemPicture } from './read-item-picture';

const wordBytes = (words: readonly number[]): Buffer => Buffer.from(words.flatMap(word => [word & 0xff, word >>> 8]));

const extractItemPictures = (rom: GbaRomReader): Buffer => {
  const tiles = itemSheets(rom);
  return Buffer.concat(RECOLORED_ITEMS.flatMap(({ box, words }) => {
    const { colors, cells } = readItemPicture(rom, tiles, box);
    return [wordBytes([...words, 0, 0]), wordBytes(colors), ...cells.map(encodeSnesPlanar4bppTile)];
  }));
};

export { extractItemPictures };
