/* @layer bridge-wasm @kind logic */
import { hintLineOf } from '../receipt-text/hint-lines';
import type { ReceiptLine } from '@rotp/game-core';
import type { Placement } from '../world/fill/placement.type';
import type { ReceiptVoice } from '../receipt-text/receipt-voice';
import type { PlanHintLine } from './hint-messages.type';

const appendHintLines = (placement: Placement, lines: ReceiptLine[], voice?: ReceiptVoice): PlanHintLine[] =>
  (placement.telepathicHints ?? []).map((hint) => {
    const index = lines.length;
    lines.push(hintLineOf(hint, placement.locations, voice));
    return { vanillaId: hint.messageId, index };
  });

export { appendHintLines };
