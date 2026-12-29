/* @layer shared-game @kind logic */
import type { ReceiptLine, SpeechStyle } from '@rotp/game-core';
import { ENGLISH_VOICE } from '../receipt-voice';
import type { ReceiptVoice } from '../receipt-voice';
import { spokenLineOf } from '../spoken-line';
import { GUIDE_TEXTS } from './guide-texts/guide-texts.constants';
import type { GuideTextKey } from './guide-texts/guide-texts.type';

const guideLineOf = (
  { says, style }: { says: GuideTextKey; style?: SpeechStyle }, values: Readonly<Record<string, string>>, voice: ReceiptVoice = ENGLISH_VOICE,
): ReceiptLine => {
  const line = spokenLineOf(GUIDE_TEXTS[voice.language][says], values, voice);
  return typeof line === 'object' && 'speech' in line ? { ...line, style } : line;
};

export { guideLineOf };
