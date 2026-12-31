/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import { itemCell } from './item-cell';
import { itemColorRow } from './item-color-row';
import { ITEM_BOX_BYTES, ITEM_BOX_TABLE, QUARTERS } from './item-picture-source.constants';
import type { ItemPicture } from './item-picture-source.type';

const readItemPicture = (rom: GbaRomReader, tiles: Uint8Array, box: number): ItemPicture => {
  const quarters = Array.from({ length: QUARTERS }, (_, at) => rom.romWord(ITEM_BOX_TABLE + box * ITEM_BOX_BYTES + at * 2));
  const [first = 0] = quarters;
  return { colors: itemColorRow(rom, first >>> 12), cells: quarters.map(word => itemCell(tiles, word)) };
};

export { readItemPicture };
