/* @layer bridge-wasm @kind logic */
import { primary } from '../receipt-text/highlight-markup/primary';
import { drawableLines, ENGLISH_VOICE, fillText, itemText, playerText } from '../receipt-text/receipt-voice';
import type { ReceiptLine } from '@rotp/game-core';
import {
  CHARACTER_CUTS, ELLIPSIS, GAMES_WITH_RECORDED_NAMES, NAME_TAIL, TRANSLATED_NAME_TAIL,
} from './foreign-item-line.constants';
import type { ReceiptVoice } from '../receipt-text/receipt-voice';
import type { ForeignItem } from './foreign-item-line.type';

const shortenedNames = (item: string, tail: RegExp): string[] => {
  const words = item.split(' ').filter((word) => word !== '');
  const byWord = words.slice(1).map((_, dropped) => words.slice(0, words.length - 1 - dropped).join(' '));
  const byCharacter = CHARACTER_CUTS.filter((cut) => cut < item.length).map((cut) => item.slice(0, cut));
  const trimmed = [...byWord, ...byCharacter].map((text) => text.replace(tail, ''));
  const unique = [...new Set(trimmed.filter((name) => name !== ''))];
  return unique.sort((a, b) => b.length - a.length).map((name) => `${name}${ELLIPSIS}`);
};

const foreignNameOf = (foreign: ForeignItem | undefined, voice: ReceiptVoice): string => {
  const item = foreign?.item?.trim() ?? '';
  if (GAMES_WITH_RECORDED_NAMES.has(foreign?.game ?? '')) return itemText(item, voice);
  return voice.spell?.(item) ?? item;
};

const foreignItemLine = (foreign: ForeignItem | undefined, voice: ReceiptVoice = ENGLISH_VOICE): ReceiptLine => {
  const { sentAlone, sentItem } = voice.texts.arrivals;
  const player = playerText(foreign?.owner, voice);
  const alone = fillText(sentAlone, { player });
  const item = foreignNameOf(foreign, voice);
  if (item === '') return alone;
  const tail = voice.language === 'en' ? NAME_TAIL : TRANSLATED_NAME_TAIL;
  const named = [item, ...shortenedNames(item, tail)].map((name) => fillText(sentItem, { item: primary(name), player }));
  return drawableLines([...named, alone], voice);
};

export { foreignItemLine };
export type { ForeignItem, ForeignItemOf, ForeignOwners } from './foreign-item-line.type';
