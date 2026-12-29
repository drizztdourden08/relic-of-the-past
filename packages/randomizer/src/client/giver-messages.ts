/* @layer bridge-wasm @kind logic */
import type { ReceiptLine } from '@rotp/game-core';
import { getCheck } from '@rotp/game-data';
import { isForeignItem } from '../archipelago/foreign-item';
import { GIVER_LINES, giverLineOf } from '../receipt-text/giver-lines';
import { ownedItemText, placedItemText } from '../receipt-text/hint-lines';
import type { HintLineSources } from '../receipt-text/hint-lines';
import { ENGLISH_VOICE } from '../receipt-text/receipt-voice';
import { sellerItemText } from '../receipt-text/seller-words';
import { SELLER_PLACES } from '../world/sellers';
import type { Placement } from '../world/fill/placement.type';
import type { LocationKey } from '../world/location-key';
import { checkIdOfLocation } from '../world/location-record';
import type { ForeignItemOf } from './foreign-item-line';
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

const vanillaPriceOf = (location: LocationKey): number =>
  SELLER_PLACES.find((seller) => seller.location === location)?.price ?? 0;

const itemTextAt = (location: LocationKey, sources: HintLineSources, foreignItemOf?: ForeignItemOf): string => {
  const item = sources.items[location];
  if (item === undefined || !isForeignItem(item)) return placedItemText(location, sources);
  const foreign = foreignItemOf?.(location);
  return ownedItemText({ item: foreign?.item ?? '', player: foreign?.owner, game: foreign?.game }, sources);
};

const appendGiverLines = (placement: Placement, lines: ReceiptLine[], receiptSources: ReceiptTextSources): PlanHintLine[] => {
  const { voice = ENGLISH_VOICE, shownPlayerOf, foreignItemOf } = receiptSources;
  const flags = scopeFlagsOfStats(placement.stats);
  const sources: HintLineSources = { items: placement.locations, voice, shownPlayerOf };
  return GIVER_LINES
    .filter(({ location, beforeSale }) => givesAnotherItem(location, placement, flags)
      || (beforeSale === true && placement.sellers?.[location] !== undefined))
    .map(({ messageId, location, says, room, beforeSale }) => {
      const terms = placement.sellers?.[location];
      const name = itemTextAt(location, sources, foreignItemOf);
      const told = beforeSale === true ? sellerItemText(terms?.says ?? 'names', placement.locations[location], name, voice) : name;
      lines.push(giverLineOf(says, told, terms?.price ?? vanillaPriceOf(location), voice));
      return { vanillaId: messageId, index: lines.length - 1, room };
    });
};

export { appendGiverLines };
