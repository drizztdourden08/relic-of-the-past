/* @layer shared-game @kind logic */
import type { ReceiptLine } from '@rotp/game-core';
import type { Lines } from '../receipt-texts/receipt-texts.type';
import { fillLines } from '../receipt-voice';
import type { ReceiptVoice } from '../receipt-voice';
import { spokenLineOf } from './spoken-line-of';
import type { Speech } from './spoken-line.type';

const isPaged = (text: Lines | Speech): text is Speech => typeof text[0] !== 'string';

const toldLineOf = (text: Lines | Speech, values: Readonly<Record<string, string>>, voice: ReceiptVoice): ReceiptLine =>
  (isPaged(text) ? spokenLineOf(text, values, voice) : fillLines(text, values, voice));

export { toldLineOf };
