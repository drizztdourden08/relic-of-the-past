/* @layer renderer-hud @kind logic */
import type { HudMenuData, HudMenuEntry } from '@rotp/hud';
import { gearLine } from './gear-line';
import { GEAR_LADDERS } from './menu-data.constants';
import { tierEntries } from './tier-entries';
import type { MenuSource } from './menu-data.type';

const gearLists = (source: MenuSource): HudMenuData['lists'] => {
  const tiers = GEAR_LADDERS.map((ladder) => ({ ladder, entries: tierEntries(ladder, source) }));
  const gear = tiers
    .filter(({ ladder }) => ladder.kind !== 'boomerang')
    .map(({ ladder, entries }) => gearLine(ladder.kind, entries))
    .filter((line): line is HudMenuEntry => line !== null);
  return { ...Object.fromEntries(tiers.map(({ ladder, entries }) => [ladder.list, entries])), gear };
};

export { gearLists };
