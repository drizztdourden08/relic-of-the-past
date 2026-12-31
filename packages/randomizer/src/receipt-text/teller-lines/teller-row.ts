/* @layer shared-game @kind logic */
import { drawableLines, ENGLISH_VOICE } from '../receipt-voice';
import { textSignsOf } from '../text-signs';
import { tellerPriceText } from './teller-price-text';
import { TELLER_TEXTS } from './teller-texts/teller-texts.constants';
import type { TellerHelp, TellerPrice } from '../../world/tellers';
import type { ReceiptVoice } from '../receipt-voice';

const tellerRow = (help: TellerHelp, price: TellerPrice, amount: number, voice: ReceiptVoice = ENGLISH_VOICE): readonly string[] => {
  const label = TELLER_TEXTS[voice.language].help[help];
  const cost = tellerPriceText(price, amount, voice);
  const { before } = textSignsOf(voice.language);
  return drawableLines([`${label}${before}${cost}`, `${label}${before}${amount}`], voice);
};

export { tellerRow };
