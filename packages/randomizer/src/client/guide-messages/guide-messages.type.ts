/* @layer bridge-wasm @kind types */
import type { SpeechStyle } from '@rotp/game-core';
import type { GuideTextKey } from '../../receipt-text/guide-lines';
import type { Placement } from '../../world/fill/placement.type';

type GuideSays = (placement: Placement) => GuideTextKey | undefined;

interface GuideRule {
  messageId: number;
  style?: SpeechStyle;
  says: GuideSays;
}

export type { GuideRule, GuideSays };
