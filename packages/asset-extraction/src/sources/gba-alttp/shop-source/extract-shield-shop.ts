/* @layer shared-asset-extraction @kind logic */
import { itemAt } from '../../../checked-read';
import type { GbaRomReader } from '../../../rom/gba-rom';
import { extractSpriteParts } from '../quest-source/extract-sprite-parts';
import { messageTextIndex } from '../quest-source/message-text-index';
import { SPRITE_PART_BYTES, THUMB_COMPARE, THUMB_MOVE } from '../quest-source/quest-source.constants';
import { thumbImmediate } from '../quest-source/thumb-immediate';
import {
  FIRST_PRICED_ITEM, SHIELD_SALES, SHIELD_SHOP, SHIELD_SHOP_STOCK_MOVES, SHOP_ITEM_PARTS, SHOP_ITEM_PART_COUNT,
  SHOP_RECEIPT_TEXTS, SHOP_ROOMS, TEXT_WORD_BYTES,
} from './shop-source.constants';

const wordBytes = (value: number): number[] => [value & 0xff, (value >>> 8) & 0xff];

const shieldSale = (rom: GbaRomReader, sale: typeof SHIELD_SALES[number], subtype: number): number[] => {
  const row = subtype - FIRST_PRICED_ITEM;
  const parts = extractSpriteParts(rom, SHOP_ITEM_PARTS + row * SHOP_ITEM_PART_COUNT * SPRITE_PART_BYTES, SHOP_ITEM_PART_COUNT);
  return [
    subtype,
    thumbImmediate(rom, sale.priceMove, THUMB_MOVE),
    thumbImmediate(rom, sale.shieldCompare, THUMB_COMPARE),
    thumbImmediate(rom, sale.itemMove, THUMB_MOVE),
    ...wordBytes(messageTextIndex(rom.romUint32(sale.refuseCode))),
    ...wordBytes(messageTextIndex(rom.romUint32(sale.shortCode))),
    ...wordBytes(messageTextIndex(rom.romWord(SHOP_RECEIPT_TEXTS + row * TEXT_WORD_BYTES))),
    ...parts.flatMap(part => [part.x & 0xff, part.y & 0xff, ...wordBytes(part.charFlags), part.size]),
  ];
};

const extractShieldShop = (rom: GbaRomReader): number[] => {
  const stock = SHIELD_SHOP_STOCK_MOVES.map(move => thumbImmediate(rom, move, THUMB_MOVE));
  return [
    rom.romByte(SHOP_ROOMS + SHIELD_SHOP),
    ...stock,
    ...SHIELD_SALES.flatMap(sale => shieldSale(rom, sale, itemAt(stock, sale.place, 'Shield shop shelf'))),
  ];
};

export { extractShieldShop };
