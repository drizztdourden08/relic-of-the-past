/* @layer bridge-wasm @kind logic */
import type { ReceiptLine } from '@rotp/game-core';
import { getCheck } from '@rotp/game-data';
import { FREE_WORDS, GIVER_LINES, giverLineOf } from '../receipt-text/giver-lines';
import type { GiverTextKey } from '../receipt-text/giver-lines';
import type { HintLineSources } from '../receipt-text/hint-lines';
import { ENGLISH_VOICE } from '../receipt-text/receipt-voice';
import { sellerItemText } from '../receipt-text/seller-words';
import { SELLER_PLACES } from '../world/sellers';
import type { Placement } from '../world/fill/placement.type';
import type { LocationKey } from '../world/location-key';
import { checkIdOfLocation } from '../world/location-record';
import { itemTextAt } from './item-text-at';
import type { PlanHintLine } from './hint-messages.type';
import { toldByGiver } from './told-by-giver';
import { scopeFlagsOfStats } from './plan-scope-flags';
import type { ReceiptTextSources } from './receipt-plan-messages.type';
import { isLockedVanilla } from './scope-lock';
import type { ScopeFlags } from './scope-lock';
import { seenItemsOf } from './seen-item';

const givesAnotherItem = (location: LocationKey, placement: Placement, flags: ScopeFlags): boolean => {
  const item = placement.locations[location];
  if (item === undefined || isLockedVanilla(location, flags)) return false;
  const checkId = checkIdOfLocation(location);
  const [only, ...others] = checkId === undefined ? [] : getCheck(checkId).vanillaItemIds;
  return others.length > 0 || only !== item;
};

const vanillaPriceOf = (location: LocationKey): number =>
  SELLER_PLACES.find((seller) => seller.location === location)?.price ?? 0;

const wordsAt = (says: GiverTextKey, price: number): GiverTextKey => (price === 0 ? FREE_WORDS[says] ?? says : says);

const appendGiverLines = (placement: Placement, lines: ReceiptLine[], receiptSources: ReceiptTextSources): PlanHintLine[] => {
  const { voice = ENGLISH_VOICE, shownPlayerOf, foreignItemOf } = receiptSources;
  const flags = scopeFlagsOfStats(placement.stats);
  return GIVER_LINES
    .filter(({ location, beforeSale }) => givesAnotherItem(location, placement, flags)
      || (beforeSale === true && placement.sellers?.[location] !== undefined))
    .map((line) => {
      const { messageId, location, says, room, beforeSale } = line;
      const terms = placement.sellers?.[location];
      const items = seenItemsOf(placement, location);
      const sources: HintLineSources = { items, voice, shownPlayerOf };
      const name = itemTextAt(location, sources, foreignItemOf);
      const told = beforeSale === true ? sellerItemText(terms?.says ?? 'names', items[location], name, voice) : name;
      const price = terms?.price ?? vanillaPriceOf(location);
      lines.push(giverLineOf(wordsAt(says, price), { item: told, price: String(price) }, voice));
      return { vanillaId: messageId, index: lines.length - 1, room, tells: toldByGiver(line, terms?.says) };
    });
};

export { appendGiverLines };
