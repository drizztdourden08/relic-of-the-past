/* @layer bridge-wasm @kind logic */
import type { ReceiptLine } from '@rotp/game-core';
import { guideLineOf } from '../../receipt-text/guide-lines';
import { ENGLISH_VOICE } from '../../receipt-text/receipt-voice';
import type { Placement } from '../../world/fill/placement.type';
import type { PlanHintLine } from '../hint-messages.type';
import type { ReceiptTextSources } from '../receipt-plan-messages.type';
import { GUIDE_RULES } from './guide-rules.constants';
import { guideValuesOf } from './guide-values-of';

const appendGuideLines = (placement: Placement, lines: ReceiptLine[], { voice = ENGLISH_VOICE }: ReceiptTextSources): PlanHintLine[] => {
  const values = guideValuesOf(placement, voice);
  const hinted = new Set(placement.telepathicHints?.map(({ messageId }) => messageId));
  return GUIDE_RULES.filter(({ messageId }) => !hinted.has(messageId)).flatMap(({ messageId, style, says, tells }) => {
    const text = says(placement);
    if (text === undefined) return [];
    lines.push(guideLineOf({ says: text, style }, values, voice));
    return [{ vanillaId: messageId, index: lines.length - 1, tells: tells && { locations: tells(placement), as: 'name' } }];
  });
};

export { appendGuideLines };
