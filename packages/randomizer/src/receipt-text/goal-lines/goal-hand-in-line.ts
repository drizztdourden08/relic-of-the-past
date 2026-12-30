/* @layer shared-game @kind logic */
import type { ReceiptLine } from '@rotp/game-core';
import type { ReceiptVoice } from '../receipt-voice';
import { spokenLineOf } from '../spoken-line';
import { GOAL_PHRASES } from './goal-lines.constants';

const goalHandInLine = (voice: ReceiptVoice): ReceiptLine => spokenLineOf(GOAL_PHRASES[voice.language].handIn, {}, voice);

export { goalHandInLine };
