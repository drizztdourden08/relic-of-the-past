/* @layer bridge-wasm @kind logic */
import type { ReceiptLine } from '@rotp/game-core';
import { getCheck } from '@rotp/game-data';
import { GIVER_LINES, giverLineOf } from '../receipt-text/giver-lines';
import type { HintLineSources } from '../receipt-text/hint-lines';
import { ENGLISH_VOICE } from '../receipt-text/receipt-voice';
import type { Placement } from '../world/fill/placement.type';
import type { LocationKey } from '../world/location-key';
import { checkIdOfLocation } from '../world/location-record';
import { itemTextAt } from './item-text-at';
import type { PlanHintLine } from './hint-messages.type';
import { scopeFlagsOfStats } from './plan-scope-flags';
import type { ReceiptTextSources } from './receipt-plan-messages.type';
import { isLockedVanilla } from './scope-lock';
import type { ScopeFlags } from './scope-lock';

const givesAnotherItem = (location: LocationKey, placement: Placement, flags: ScopeFlags): boolean => {
  const item = placement.locations[location];
  if (item === undefined || isLockedVanilla(location, flags)) return false;
  const checkId = checkIdOfLocation(location);
  const [only, ...others] = checkId === undefined ? [] : getCheck(checkId).vanillaItemIds;
  return others.length > 0 || only !== item;
};

const appendGiverLines = (placement: Placement, lines: ReceiptLine[], receiptSources: ReceiptTextSources): PlanHintLine[] => {
  const { voice = ENGLISH_VOICE, shownPlayerOf, foreignItemOf } = receiptSources;
  const flags = scopeFlagsOfStats(placement.stats);
  const sources: HintLineSources = { items: placement.locations, voice, shownPlayerOf };
  return GIVER_LINES
    .filter(({ location }) => givesAnotherItem(location, placement, flags))
    .map(({ messageId, location, says, room }) => {
      lines.push(giverLineOf(says, { item: itemTextAt(location, sources, foreignItemOf) }, voice));
      return { vanillaId: messageId, index: lines.length - 1, room };
    });
};

export { appendGiverLines };
