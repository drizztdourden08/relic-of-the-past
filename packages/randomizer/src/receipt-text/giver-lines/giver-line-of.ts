/* @layer shared-game @kind logic */
import type { ReceiptLine } from '@rotp/game-core';
import { ENGLISH_VOICE } from '../receipt-voice';
import type { ReceiptVoice } from '../receipt-voice';
import { spokenLineOf } from '../spoken-line';
import { GIVER_TEXTS } from './giver-texts/giver-texts.constants';
import type { GiverTextKey } from './giver-texts/giver-texts.type';

const giverLineOf = (
  says: GiverTextKey, item: string, price: number, voice: ReceiptVoice = ENGLISH_VOICE,
): ReceiptLine => spokenLineOf(GIVER_TEXTS[voice.language][says], { item, price: String(price) }, voice);

export { giverLineOf };
