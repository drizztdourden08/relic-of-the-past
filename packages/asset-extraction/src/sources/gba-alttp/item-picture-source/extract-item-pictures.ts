/* @layer shared-asset-extraction @kind logic */
import { decompressGbaLz77 } from '../../../compression/gba-lz77';
import { gbaAddressToOffset } from '../../../rom/gba-rom';
import type { GbaRomReader } from '../../../rom/gba-rom';
import { BG_SHEET_POINTER_TABLE, POINTER_BYTES } from '../graphics-source/graphics-source.constants';
import { itemCell } from './item-cell';
import { itemColorRow } from './item-color-row';
import { ITEM_BOX_BYTES, ITEM_BOX_TABLE, ITEM_SHEETS, QUARTERS, RECOLORED_ITEMS } from './item-picture-source.constants';
import type { RecoloredItem } from './item-picture-source.type';

const wordBytes = (words: readonly number[]): Buffer => Buffer.from(words.flatMap(word => [word & 0xff, word >>> 8]));

const itemRecord = (rom: GbaRomReader, tiles: Uint8Array, { box, words }: RecoloredItem): Buffer => {
  const quarters = Array.from({ length: QUARTERS }, (_, at) => rom.romWord(ITEM_BOX_TABLE + box * ITEM_BOX_BYTES + at * 2));
  const [first = 0] = quarters;
  return Buffer.concat([
    wordBytes([...words, 0, 0]),
    wordBytes(itemColorRow(rom, first >>> 12)),
    ...quarters.map(word => itemCell(tiles, word)),
  ]);
};

const extractItemPictures = (rom: GbaRomReader): Buffer => {
  const tiles = Buffer.concat(ITEM_SHEETS.map(id =>
    decompressGbaLz77(rom, gbaAddressToOffset(rom.romUint32(BG_SHEET_POINTER_TABLE + id * POINTER_BYTES))).data));
  return Buffer.concat(RECOLORED_ITEMS.map(item => itemRecord(rom, tiles, item)));
};

export { extractItemPictures };
