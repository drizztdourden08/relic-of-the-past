/* @layer shared-game @kind logic */
import type { ReceiptLine } from '@rotp/game-core';
import type { ShopPrice } from '../../world/shops/shop-price.type';
import { primary } from '../highlight-markup/primary';
import { demandLabelOf } from '../pond-demand-lines/demand-label-of';
import { drawableLines, fillText, pluralText } from '../receipt-voice';
import type { ReceiptVoice } from '../receipt-voice';
import { MINIGAME_TEXTS } from './minigame-texts.constants';
import type { MinigameRound } from './minigame-round.type';
import type { MinigameTexts } from './minigame-texts.type';

const OFFER_TEXT: Readonly<Partial<Record<MinigameRound['game'], 'digging' | 'archery' | 'ball' | 'pots'>>> = {
  digging: 'digging', archery: 'archery', 'grove-ball': 'ball', 'grove-pots': 'pots',
};

const priceTextOf = (price: ShopPrice, { cost, show, free }: MinigameTexts, voice: ReceiptVoice): string => {
  if (price.currency !== 'item' && price.amount === 0) return free;
  return fillText(price.currency === 'item' ? show : cost, { want: primary(demandLabelOf(price, voice)) });
};

/** The question a host asks before a round: what the player gets, and what it costs. */
const minigameRoundLine = ({ game, chests, seconds, shots }: MinigameRound, price: ShopPrice, voice: ReceiptVoice): ReceiptLine => {
  const texts = MINIGAME_TEXTS[voice.language];
  const offer = texts[OFFER_TEXT[game] ?? 'chest'];
  const cost = priceTextOf(price, texts, voice);
  const given = fillText(offer, {
    chests: pluralText(texts.chests, chests, voice), seconds: String(seconds), shots: pluralText(texts.shots, shots, voice),
  });
  return {
    ask: drawableLines([`${given} ${cost}`, cost], voice), prompt: drawableLines([texts.prompt], voice), yes: texts.yes, no: texts.no,
  };
};

export { minigameRoundLine };
