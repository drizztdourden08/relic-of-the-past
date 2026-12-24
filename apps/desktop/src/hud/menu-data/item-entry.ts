/* @layer renderer-hud @kind logic */
import type { ItemCell } from '@rotp/game-data';
import type { HudMenuEntry } from '@rotp/hud';
import { amountOf } from './amount-of';
import { buildEntry } from './build-entry';
import { flag } from './flag';
import { itemIdOf } from './item-id-of';
import { magicOf } from './magic-of';
import { FIRST_BOTTLE } from './menu-data.constants';
import { slotOf } from './slot-of';
import type { MenuSource } from './menu-data.type';

const itemEntry = (cell: ItemCell, { game, i18n }: MenuSource): HudMenuEntry => {
  const { hudItem, saveIndex, sprite, owned } = cell;
  const { items, bottles } = game.inventory;
  const saved = (hudItem >= FIRST_BOTTLE ? bottles[hudItem - FIRST_BOTTLE] : items[saveIndex]) ?? 0;
  const id = itemIdOf(hudItem, saved);
  const inUse = flag(owned && game.activeItem === hudItem);
  return buildEntry({
    id, i18n, picture: sprite, textAmount: saved,
    numbers: {
      owned: flag(owned), worn: inUse, active: inUse, slot: slotOf(game, 'items', id),
      ...amountOf(game, hudItem, owned), ...magicOf(id, game.hud.magicLevel),
    },
  });
};

export { itemEntry };
