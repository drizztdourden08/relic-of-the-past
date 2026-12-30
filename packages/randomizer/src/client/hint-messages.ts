/* @layer bridge-wasm @kind logic */
import { hintLineOf } from '../receipt-text/hint-lines';
import { hintedPlacesOf } from './hinted-places-of';
import type { ReceiptLine } from '@rotp/game-core';
import type { Placement } from '../world/fill/placement.type';
import type { PlanHintLine } from './hint-messages.type';
import type { ReceiptTextSources } from './receipt-plan-messages.type';

const appendHintLines = (placement: Placement, lines: ReceiptLine[], sources: ReceiptTextSources): PlanHintLine[] => {
  const { voice, shownPlayerOf } = sources;
  return (placement.telepathicHints ?? []).map((hint) => {
    const index = lines.length;
    lines.push(hintLineOf(hint, placement.locations, voice, shownPlayerOf));
    return { vanillaId: hint.messageId, index, tells: { locations: hintedPlacesOf(hint), as: 'name' } };
  });
};

export { appendHintLines };
