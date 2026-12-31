/* @layer shared-asset-extraction @kind logic */
import { packArrays } from '../../asset-builder/pack-arrays';
import { withBeeShopLines } from '../../text/data/bee-shop-lines/with-bee-shop-lines';
import { groveLines } from '../../text/data/grove-lines/grove-lines';
import { palaceLines } from '../../text/data/palace-lines/palace-lines';
import { plainQuarterMagicLines } from '../../text/data/quarter-magic-lines/plain-quarter-magic-lines';
import { riddleLines } from '../../text/data/riddle-lines/riddle-lines';
import { withHandheldMenuLines } from '../../text/data/handheld-menu-lines/with-handheld-menu-lines';
import { US_MESSAGE_COUNT } from '../message-map/message-map.constants';
import { JAPANESE_TEXT_FLAG, NOT_US_ROM_FLAG } from '../text/core-encoding.constants';
import { encodeForCore } from '../text/encode-for-core';
import type { JapaneseEntryParams, JapanesePackedEntry } from './japanese-entry.type';
import { JAPANESE_RANDOMIZER_TEMPLATES } from './japanese-templates.constants';

const buildJapaneseEntry = (params: JapaneseEntryParams): JapanesePackedEntry => {
  const { code, texts, quarterMagic = plainQuarterMagicLines('ja'), cards } = params;
  if (texts.length !== US_MESSAGE_COUNT) {
    throw new Error(`buildJapaneseEntry: expected ${US_MESSAGE_COUNT} dialogue lines for "${code}", got ${texts.length}`);
  }
  const before = [...JAPANESE_RANDOMIZER_TEMPLATES, ...quarterMagic, ...groveLines('ja'), ...palaceLines('ja'), ...riddleLines('ja')];
  const dialogue = [...texts, ...withHandheldMenuLines(withBeeShopLines(before, 'ja'), 'ja', cards)]
    .map((text) => Buffer.from(encodeForCore(text)));
  return {
    code,
    base: code,
    langData: packArrays([packArrays([Buffer.alloc(0)]), packArrays(dialogue)]),
    fontPacked: packArrays([Buffer.alloc(0), Buffer.alloc(0)]),
    flags: JAPANESE_TEXT_FLAG | NOT_US_ROM_FLAG,
  };
};

export { buildJapaneseEntry };
