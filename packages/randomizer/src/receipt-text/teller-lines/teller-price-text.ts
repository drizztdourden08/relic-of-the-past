/* @layer shared-game @kind logic */
import { pluralText } from '../receipt-voice';
import { TELLER_TEXTS } from './teller-texts/teller-texts.constants';
import type { TellerPrice } from '../../world/tellers';
import type { ReceiptVoice } from '../receipt-voice';

const tellerPriceText = ({ pay, bottle }: TellerPrice, amount: number, voice: ReceiptVoice): string => {
  const { amounts, bottles } = voice.texts.demand;
  if (amount === 0) return TELLER_TEXTS[voice.language].free;
  if (pay !== 'bottle') return pluralText(amounts[pay], amount, voice);
  return bottle === undefined ? '' : pluralText(bottles[bottle], amount, voice);
};

export { tellerPriceText };
