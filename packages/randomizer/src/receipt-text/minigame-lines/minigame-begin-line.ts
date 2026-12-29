/* @layer shared-game @kind logic */
import type { ReceiptLine } from '@rotp/game-core';
import { drawableLines, fillText, pluralText } from '../receipt-voice';
import type { ReceiptVoice } from '../receipt-voice';
import { MINIGAME_TEXTS } from './minigame-texts.constants';

const minigameBeginLine = (chests: number, voice: ReceiptVoice): ReceiptLine => {
  const { begin, chests: forms } = MINIGAME_TEXTS[voice.language];
  return drawableLines([fillText(begin, { chests: pluralText(forms, chests, voice) })], voice);
};

export { minigameBeginLine };
