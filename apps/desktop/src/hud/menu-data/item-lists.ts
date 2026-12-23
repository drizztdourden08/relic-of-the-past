/* @layer renderer-hud @kind logic */
import type { HudMenuData } from '@rotp/hud';
import { itemEntry } from './item-entry';
import { FIRST_BOTTLE, FIRST_MEDALLION, LAST_MEDALLION } from './menu-data.constants';
import type { MenuSource } from './menu-data.type';

const listOf = (hudItem: number): 'items' | 'medallions' | 'bottles' => {
  if (hudItem >= FIRST_BOTTLE) return 'bottles';
  return hudItem >= FIRST_MEDALLION && hudItem <= LAST_MEDALLION ? 'medallions' : 'items';
};

const itemLists = (source: MenuSource): HudMenuData['lists'] => {
  const entriesIn = (list: ReturnType<typeof listOf>) =>
    source.cells.filter(({ hudItem }) => listOf(hudItem) === list).map((cell) => itemEntry(cell, source));
  return { items: entriesIn('items'), medallions: entriesIn('medallions'), bottles: entriesIn('bottles') };
};

export { itemLists };
