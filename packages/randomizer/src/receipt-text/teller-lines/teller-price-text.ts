/* @layer shared-game @kind logic */
import { itemKeyName } from '../../world/display-names/item-key-name';
import { fillText, itemText, pluralText } from '../receipt-voice';
import { TELLER_TEXTS } from './teller-texts/teller-texts.constants';
import type { TellerPrice } from '../../world/tellers';
import type { ReceiptVoice } from '../receipt-voice';

const tellerPriceText = ({ pay, bottle, item }: TellerPrice, amount: number, voice: ReceiptVoice): string => {
  const { amounts, bottles } = voice.texts.demand;
  const { free, show } = TELLER_TEXTS[voice.language];
  if (amount === 0) return free;
  if (pay === 'item') return item === undefined ? '' : fillText(show, { item: itemText(itemKeyName(item), voice) });
  if (pay !== 'bottle') return pluralText(amounts[pay], amount, voice);
  return bottle === undefined ? '' : pluralText(bottles[bottle], amount, voice);
};

export { tellerPriceText };
