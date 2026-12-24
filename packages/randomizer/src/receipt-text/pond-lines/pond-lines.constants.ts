/* @layer shared-game @kind constants */
import { ENGLISH_VOICE } from '../receipt-voice';
import type { ReceiptLine } from '@rotp/game-core';

const POND_AWARD_MORE_LINE: ReceiptLine = ENGLISH_VOICE.texts.pond.awardMore;

const POND_AWARD_LAST_LINE: ReceiptLine = ENGLISH_VOICE.texts.pond.awardLast;

const POND_CLOSED_LINE: ReceiptLine = ENGLISH_VOICE.texts.pond.closed;

export { POND_AWARD_LAST_LINE, POND_AWARD_MORE_LINE, POND_CLOSED_LINE };
