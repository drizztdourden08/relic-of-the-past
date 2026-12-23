/* @layer renderer-hud @kind logic */
import type { HudMenuData, HudMenuEntry } from '@rotp/hud';
import { gearLine } from './gear-line';
import { gloveEntries } from './glove-entries';
import { GEAR_LADDERS } from './menu-data.constants';
import { tierEntries } from './tier-entries';
import type { MenuSource } from './menu-data.type';

const gearLists = (source: MenuSource): HudMenuData['lists'] => {
  const gloves = gloveEntries(source);
  const lists = Object.fromEntries(GEAR_LADDERS.map((ladder) => [ladder.list, tierEntries(ladder, source)]));
  const lines = [
    gearLine('sword', lists.swords ?? []), gearLine('shield', lists.shields ?? []),
    gearLine('mail', lists.mails ?? []), gearLine('gloves', gloves), gearLine('bow', lists.bows ?? []),
  ];
  return { ...lists, gloves, gear: lines.filter((line): line is HudMenuEntry => line !== null) };
};

export { gearLists };
