/* @layer renderer-hud @kind logic */
import type { HudMenuData, HudMenuEntry } from '@rotp/hud';
import { heldCells } from './held-cells';
import { itemEntry } from './item-entry';
import { FIRST_BOTTLE, FIRST_MEDALLION, LAST_MEDALLION } from './menu-data.constants';
import { withNameOrder } from './with-name-order';
import type { MenuSource } from './menu-data.type';

const listOf = (hudItem: number): 'items' | 'medallions' | 'bottles' => {
  if (hudItem >= FIRST_BOTTLE) return 'bottles';
  return hudItem >= FIRST_MEDALLION && hudItem <= LAST_MEDALLION ? 'medallions' : 'items';
};

const itemLists = (source: MenuSource): HudMenuData['lists'] => {
  const { cells, game, i18n } = source;
  const held = heldCells(cells, game);
  const entriesIn = (...lists: ReturnType<typeof listOf>[]): HudMenuEntry[] => withNameOrder(
    held.filter(({ hudItem }) => lists.includes(listOf(hudItem))).map((cell) => itemEntry(cell, source)), i18n.language,
  );
  return {
    items: entriesIn('items'), medallions: entriesIn('medallions'), bottles: entriesIn('bottles'),
    tools: entriesIn('items', 'medallions'),
  };
};

export { itemLists };
