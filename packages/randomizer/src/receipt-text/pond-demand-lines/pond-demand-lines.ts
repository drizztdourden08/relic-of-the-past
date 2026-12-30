/* @layer shared-game @kind logic */
import { capitalizeMarked } from '../highlight-markup/capitalize-marked';
import { primary } from '../highlight-markup/primary';
import { ENGLISH_VOICE, fillLines, fillText, pluralText } from '../receipt-voice';
import { demandCountOf } from './demand-count-of';
import { demandLabelOf } from './demand-label-of';
import type { ShopPrice } from '../../world/shops/shop-price.type';
import type { ReceiptVoice } from '../receipt-voice';
import type { PondDemandLineSet, PondDemandPlace } from './pond-demand-lines.type';

const closingOf = (place: PondDemandPlace, voice: ReceiptVoice): string => {
  const { closingLast, closingMore } = voice.texts.demand;
  if (place === 'wish') return '';
  return ` ${place === 'more' ? closingMore : closingLast}`;
};

const isFree = (demand: ShopPrice): boolean => demand.currency !== 'item' && demand.amount === 0;

const templatesOf = (demand: ShopPrice, place: PondDemandPlace, voice: ReceiptVoice) => {
  const { demand: texts } = voice.texts;
  if (isFree(demand)) {
    const { ask, prompt, yes, award } = texts.free;
    return { ask, prompt, refuse: texts.goodsRefuse, yes, award: place === 'wish' ? award : undefined };
  }
  if (demand.currency === 'item') {
    return {
      ask: texts.itemAsk, prompt: texts.itemPrompt, refuse: texts.itemRefuse, award: texts.itemAward, yes: texts.show,
    };
  }
  return {
    ask: texts.goodsAsk,
    prompt: demand.currency === 'bottle' ? texts.bottlePrompt : texts.amountPrompt,
    refuse: texts.goodsRefuse,
    yes: texts.yes,
    award: place === 'wish' ? texts.goodsAward : undefined,
  };
};

const pondDemandLinesOf = (
  demand: ShopPrice, place: PondDemandPlace, voice: ReceiptVoice = ENGLISH_VOICE,
): PondDemandLineSet => {
  const { no, pronoun } = voice.texts.demand;
  const { ask, award, prompt, refuse, yes } = templatesOf(demand, place, voice);
  const label = primary(demandLabelOf(demand, voice));
  const values = {
    item: label,
    want: label,
    Want: capitalizeMarked(label),
    it: pronoun === null ? '' : pluralText(pronoun, demandCountOf(demand), voice),
    closing: closingOf(place, voice),
  };
  return {
    ask: {
      ask: fillLines(ask, values, voice), prompt: fillLines(prompt, values, voice), yes: fillText(yes, values), no,
    },
    refuse: fillLines(refuse, values, voice),
    ...(award === undefined ? {} : { award: fillLines(award, values, voice) }),
  };
};

export { pondDemandLinesOf };
