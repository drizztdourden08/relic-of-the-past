/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import { extractSpriteParts } from './extract-sprite-parts';
import { messageTextIndex } from './message-text-index';
import {
  ENTITY_PROPERTY_TABLES, GATEKEEPER_ENTITY_TYPE, GATEKEEPER_HERO_CODE, GATEKEEPER_NOT_HERO_MOVE,
  GATEKEEPER_NOT_HERO_SHIFT, GATEKEEPER_OFFER_CODE, GATEKEEPER_PART_COUNT_MOVE, GATEKEEPER_PART_TABLE,
  GATEKEEPER_PRICE_COMPARE, GATEKEEPER_PRICE_MOVE, GATEKEEPER_REFUSE_CODE, GATEKEEPER_X_NUDGE_ADD, THUMB_ADD,
  THUMB_COMPARE, THUMB_MOVE,
} from './quest-source.constants';
import type { GbaPalaceGatekeeper } from './quest-source.type';
import { thumbImmediate } from './thumb-immediate';
import { thumbShiftAmount } from './thumb-shift-amount';

const gatekeeperPrice = (rom: GbaRomReader): number => {
  const price = thumbImmediate(rom, GATEKEEPER_PRICE_MOVE, THUMB_MOVE);
  if (thumbImmediate(rom, GATEKEEPER_PRICE_COMPARE, THUMB_COMPARE) !== price - 1) {
    throw new Error('The gatekeeper price check and the amount taken disagree');
  }
  return price;
};

const notHeroCode = (rom: GbaRomReader): number =>
  thumbImmediate(rom, GATEKEEPER_NOT_HERO_MOVE, THUMB_MOVE) << thumbShiftAmount(rom, GATEKEEPER_NOT_HERO_SHIFT);

const extractGatekeeper = (rom: GbaRomReader): GbaPalaceGatekeeper => ({
  entityType: GATEKEEPER_ENTITY_TYPE,
  properties: ENTITY_PROPERTY_TABLES.map(table => rom.romByte(table + GATEKEEPER_ENTITY_TYPE)),
  xNudge: thumbImmediate(rom, GATEKEEPER_X_NUDGE_ADD, THUMB_ADD),
  price: gatekeeperPrice(rom),
  offerText: messageTextIndex(rom.romUint32(GATEKEEPER_OFFER_CODE)),
  refuseText: messageTextIndex(rom.romUint32(GATEKEEPER_REFUSE_CODE)),
  notHeroText: messageTextIndex(notHeroCode(rom)),
  heroText: messageTextIndex(rom.romUint32(GATEKEEPER_HERO_CODE)),
  parts: extractSpriteParts(rom, GATEKEEPER_PART_TABLE, thumbImmediate(rom, GATEKEEPER_PART_COUNT_MOVE, THUMB_MOVE)),
});

export { extractGatekeeper };
