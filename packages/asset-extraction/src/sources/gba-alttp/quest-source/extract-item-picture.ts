/* @layer shared-asset-extraction @kind logic */
import { convertGbaSheetToSnes4bpp } from '../../../graphics/gba-native';
import type { GbaRomReader } from '../../../rom/gba-rom';
import {
  ITEM_PICTURE_BOTTOM_ROW, ITEM_PICTURE_FIRST_SHEET, ITEM_PICTURE_OFFSET_MASK, ITEM_PICTURE_ROW_BYTES,
  ITEM_PICTURE_SHEET_SHIFT, ITEM_PICTURE_TABLE,
} from './lumberjack.constants';
import { readSpriteSheet } from './read-sprite-sheet';

const extractItemPicture = (rom: GbaRomReader, graphic: number): Buffer => {
  const word = rom.romWord(ITEM_PICTURE_TABLE + graphic * 2);
  const sheet = readSpriteSheet(rom, ITEM_PICTURE_FIRST_SHEET + (word >>> ITEM_PICTURE_SHEET_SHIFT));
  const top = word & ITEM_PICTURE_OFFSET_MASK;
  const rows = [top, top + ITEM_PICTURE_BOTTOM_ROW].map(offset => sheet.subarray(offset, offset + ITEM_PICTURE_ROW_BYTES));
  if (rows.some(row => row.length !== ITEM_PICTURE_ROW_BYTES)) throw new Error(`Item picture ${graphic} runs past its sheet`);
  return convertGbaSheetToSnes4bpp(Buffer.concat(rows));
};

export { extractItemPicture };
