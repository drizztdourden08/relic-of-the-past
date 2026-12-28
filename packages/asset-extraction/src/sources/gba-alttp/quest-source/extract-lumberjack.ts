/* @layer shared-asset-extraction @kind logic */
import { itemAt } from '../../../checked-read';
import type { GbaRomReader } from '../../../rom/gba-rom';
import { assertItemHeldLike } from './assert-item-held-like';
import { extractItemPicture } from './extract-item-picture';
import { extractPartTiles } from './extract-part-tiles';
import { extractSpriteParts } from './extract-sprite-parts';
import { extractSwordTechnique } from './extract-sword-technique';
import {
  BASKET_CARRIER_ITEM, ITEM_GRAPHIC_TABLE, LUMBERJACK_ACCEPTED_MOVE, LUMBERJACK_BASKET_ITEM_MOVE,
  LUMBERJACK_CARVING_CODE, LUMBERJACK_CARVING_COMPARES, LUMBERJACK_CLOSED_CODE, LUMBERJACK_DECLINED_CODE,
  LUMBERJACK_DONE_CODE, LUMBERJACK_ENTITY_TYPE, LUMBERJACK_EXPLAIN_CODE, LUMBERJACK_LAST_RIGHT_MOVE,
  LUMBERJACK_OFFER_MOVE, LUMBERJACK_PART_COUNT_MOVE, LUMBERJACK_PART_TABLE, LUMBERJACK_RIGHT_MOVE, LUMBERJACK_ROOM,
  LUMBERJACK_WRONG_MOVE, LUMBERJACK_X_NUDGE_ADD, RIDDLE_CATCH_COOLDOWN_MOVE, SPRITE_PAGE_BIT, SPRITE_PROPERTY_OAM,
  TECHNIQUE_CARRIER_ITEM, THUMB_INSTRUCTION_BYTES,
} from './lumberjack.constants';
import { messageTextIndex } from './message-text-index';
import { ENTITY_PROPERTY_TABLES, THUMB_ADD, THUMB_COMPARE, THUMB_MOVE } from './quest-source.constants';
import type { GbaLumberjack } from './quest-source.type';
import { thumbImmediate } from './thumb-immediate';
import { thumbShiftAmount } from './thumb-shift-amount';

const shiftedCode = (rom: GbaRomReader, address: number): number =>
  thumbImmediate(rom, address, THUMB_MOVE) << thumbShiftAmount(rom, address + THUMB_INSTRUCTION_BYTES);

const lumberjackTexts = (rom: GbaRomReader): number[] => [
  rom.romUint32(LUMBERJACK_CLOSED_CODE),
  shiftedCode(rom, LUMBERJACK_OFFER_MOVE),
  rom.romUint32(LUMBERJACK_DECLINED_CODE),
  shiftedCode(rom, LUMBERJACK_ACCEPTED_MOVE),
  rom.romUint32(LUMBERJACK_EXPLAIN_CODE),
  shiftedCode(rom, LUMBERJACK_RIGHT_MOVE),
  rom.romUint32(LUMBERJACK_CARVING_CODE),
  shiftedCode(rom, LUMBERJACK_LAST_RIGHT_MOVE),
  rom.romUint32(LUMBERJACK_DONE_CODE),
  shiftedCode(rom, LUMBERJACK_WRONG_MOVE),
].map(messageTextIndex);

const basketPicture = (rom: GbaRomReader): Buffer => {
  const basket = thumbImmediate(rom, LUMBERJACK_BASKET_ITEM_MOVE, THUMB_MOVE);
  assertItemHeldLike(rom, basket, BASKET_CARRIER_ITEM);
  return extractItemPicture(rom, rom.romByte(ITEM_GRAPHIC_TABLE + basket));
};

const extractLumberjack = (rom: GbaRomReader): GbaLumberjack => {
  const properties = ENTITY_PROPERTY_TABLES.map(table => rom.romByte(table + LUMBERJACK_ENTITY_TYPE));
  if ((itemAt(properties, SPRITE_PROPERTY_OAM, 'Lumberjack properties') & SPRITE_PAGE_BIT) === 0) throw new Error('The lumberjack does not draw from the room sprite sheets');
  const parts = extractSpriteParts(rom, LUMBERJACK_PART_TABLE, thumbImmediate(rom, LUMBERJACK_PART_COUNT_MOVE, THUMB_MOVE));
  return {
    entityType: LUMBERJACK_ENTITY_TYPE,
    room: LUMBERJACK_ROOM,
    properties,
    xNudge: thumbImmediate(rom, LUMBERJACK_X_NUDGE_ADD, THUMB_ADD),
    catchCooldown: thumbImmediate(rom, RIDDLE_CATCH_COOLDOWN_MOVE, THUMB_MOVE),
    basketCarrier: BASKET_CARRIER_ITEM,
    techniqueCarrier: TECHNIQUE_CARRIER_ITEM,
    carvingRiddles: LUMBERJACK_CARVING_COMPARES.map(address => thumbImmediate(rom, address, THUMB_COMPARE)),
    technique: extractSwordTechnique(rom),
    texts: lumberjackTexts(rom),
    parts,
    tiles: extractPartTiles(rom, LUMBERJACK_ROOM, parts),
    basketPicture: basketPicture(rom),
  };
};

export { extractLumberjack };
