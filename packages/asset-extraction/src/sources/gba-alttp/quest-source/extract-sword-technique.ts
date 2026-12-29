/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import { assertItemHeldLike } from './assert-item-held-like';
import {
  ITEM_GRAPHIC_TABLE, ITEM_MESSAGE_TABLE, LUMBERJACK_TECHNIQUE_ITEM_ADD, LUMBERJACK_TECHNIQUE_LAST_MOVE,
  TECHNIQUE_CARRIER_ITEM,
} from './lumberjack.constants';
import { messageTextIndex } from './message-text-index';
import { THUMB_ADD, THUMB_MOVE } from './quest-source.constants';
import type { GbaSwordTechnique } from './quest-source.type';
import { thumbImmediate } from './thumb-immediate';

const extractSwordTechnique = (rom: GbaRomReader): GbaSwordTechnique => {
  const first = thumbImmediate(rom, LUMBERJACK_TECHNIQUE_ITEM_ADD, THUMB_ADD);
  const last = thumbImmediate(rom, LUMBERJACK_TECHNIQUE_LAST_MOVE, THUMB_MOVE);
  const items = Array.from({ length: last - first + 1 }, (_, level) => first + level);
  const texts = new Set(items.map(item => rom.romWord(ITEM_MESSAGE_TABLE + item * 2)));
  if (texts.size !== 1) throw new Error('The sword technique items do not share one message');
  for (const item of items) assertItemHeldLike(rom, item, TECHNIQUE_CARRIER_ITEM);
  return {
    graphics: items.map(item => rom.romByte(ITEM_GRAPHIC_TABLE + item)),
    learnedText: messageTextIndex(rom.romWord(ITEM_MESSAGE_TABLE + first * 2)),
  };
};

export { extractSwordTechnique };
