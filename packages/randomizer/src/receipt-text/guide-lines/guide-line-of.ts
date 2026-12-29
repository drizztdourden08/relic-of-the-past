/* @layer shared-game @kind logic */
import type { SpeechReceiptLine } from '@rotp/game-core';
import { ENGLISH_VOICE, fillLines } from '../receipt-voice';
import type { ReceiptVoice } from '../receipt-voice';
import { GUIDE_TEXTS } from './guide-texts/guide-texts.constants';
import type { GuideTextKey } from './guide-texts/guide-texts.type';

const guideLineOf = (
  says: GuideTextKey, values: Readonly<Record<string, string>>, voice: ReceiptVoice = ENGLISH_VOICE,
): SpeechReceiptLine => ({ speech: GUIDE_TEXTS[voice.language][says].map((page) => fillLines(page, values, voice)) });

export { guideLineOf };
