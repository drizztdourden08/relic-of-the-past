/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { ARROW_SLOT_INDEXES, RETRO_QUIVER_SLOT_INDEX, RETRO_QUIVER_PRICE, RETRO_REFILL_ITEM, CANONICAL_SLOTS, itemKeyName } from '@rotp/randomizer';
import type { ShopSlotFacts, RetroBowSetting, ShopScope } from '@rotp/randomizer';
import { checkName, itemName } from '@app/game/record-text';
import { retroShuffledNote } from './retro-shuffled-note';
import { retroVanillaNote } from './retro-vanilla-note';

const shelfNameOf = ({ checkId, shopName, position }: ShopSlotFacts): string =>
  checkName({ id: checkId, name: position === 'Single' ? shopName : `${shopName} ${position}` });

const canonicalSlotAt = (index: number): ShopSlotFacts => {
  const slot = CANONICAL_SLOTS[index];
  if (slot === undefined) throw new Error(`No canonical shop slot at index ${index}`);
  return slot;
};

const retroShopNoteOf = (scope: ShopScope, setting: RetroBowSetting | undefined, t: I18n['t']): string | null => {
  if (!setting?.enabled) return null;
  const quiver = canonicalSlotAt(RETRO_QUIVER_SLOT_INDEX);
  const others = ARROW_SLOT_INDEXES
    .filter((index) => index !== RETRO_QUIVER_SLOT_INDEX)
    .map((index) => shelfNameOf(canonicalSlotAt(index)));
  const shelf = {
    quiverShelf: shelfNameOf(quiver),
    quiverPrice: RETRO_QUIVER_PRICE,
    refill: itemName({ id: RETRO_REFILL_ITEM, name: itemKeyName(RETRO_REFILL_ITEM) }),
    refillPrice: quiver.price,
    otherShelves: others,
  };
  return scope.mode === 'vanilla' ? retroVanillaNote(shelf, t) : retroShuffledNote(shelf, t);
};

export { retroShopNoteOf };
