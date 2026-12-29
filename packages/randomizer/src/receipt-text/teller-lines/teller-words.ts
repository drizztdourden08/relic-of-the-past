/* @layer shared-game @kind logic */
import { drawableLines, ENGLISH_VOICE } from '../receipt-voice';
import { TELLER_TEXTS } from './teller-texts/teller-texts.constants';
import type { ReceiptVoice } from '../receipt-voice';
import type { TellerWord } from './teller-lines.type';

const tellerWords = (word: TellerWord, voice: ReceiptVoice = ENGLISH_VOICE): readonly string[] =>
  drawableLines([TELLER_TEXTS[voice.language][word]].flat(), voice);

export { tellerWords };
