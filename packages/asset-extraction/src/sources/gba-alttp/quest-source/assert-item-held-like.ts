/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import { ITEM_NO_PALETTE, ITEM_PALETTE_TABLE, ITEM_SHAPE_TABLES } from './lumberjack.constants';

const assertItemHeldLike = (rom: GbaRomReader, item: number, carrier: number): void => {
  const sameShape = ITEM_SHAPE_TABLES.every(table => rom.romByte(table + item) === rom.romByte(table + carrier));
  const palette = rom.romByte(ITEM_PALETTE_TABLE + item);
  const samePalette = palette === ITEM_NO_PALETTE || palette === rom.romByte(ITEM_PALETTE_TABLE + carrier);
  if (!sameShape || !samePalette) {
    throw new Error(`Item 0x${item.toString(16)} is not held up like item 0x${carrier.toString(16)}`);
  }
};

export { assertItemHeldLike };
