/* @layer renderer-hud @kind logic */
import type { HudMenuEntry } from '@rotp/hud';
import { acquiredPlace } from './acquired-place';
import { amountOf } from './amount-of';
import { buildEntry } from './build-entry';
import { flag } from './flag';
import { groupOrderOf } from './group-order-of';
import { magicOf } from './magic-of';
import { hasPair } from './has-pair';
import { FIRST_BOTTLE } from './menu-data.constants';
import { slotOf } from './slot-of';
import type { HeldCell, MenuSource } from './menu-data.type';

const itemEntry = (cell: HeldCell, { game, i18n }: MenuSource): HudMenuEntry => {
  const { id, textId = id, pairOf, hudItem, saveIndex, sprite, owned, apart } = cell;
  const { items, bottles } = game.inventory;
  const saved = cell.value ?? (hudItem >= FIRST_BOTTLE ? bottles[hudItem - FIRST_BOTTLE] : items[saveIndex]) ?? 0;
  const inUse = flag(owned && !apart && game.activeItem === hudItem);
  const slot = owned ? slotOf(game, 'items', id) : 0;
  const entry = buildEntry({
    id, textId, i18n, picture: sprite, textAmount: saved,
    numbers: {
      owned: flag(owned), has_pair: flag(hasPair(cell, game.inventory.shared)), worn: inUse, active: inUse,
      slot, side: flag(game.sideSlots.includes(slot)),
      acquired: owned ? acquiredPlace(game.acquired, id) : 0, group_order: groupOrderOf(id, saved),
      ...amountOf(game, hudItem, owned), ...magicOf(id, game.hud.magicLevel),
    },
  });
  return { ...entry, ...(pairOf ? { pairOf } : {}), ...(apart ? { apart } : {}) };
};

export { itemEntry };
