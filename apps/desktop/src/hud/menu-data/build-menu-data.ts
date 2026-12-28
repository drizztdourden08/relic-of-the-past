/* @layer renderer-hud @kind logic */
import { buildItemCells } from '@rotp/game-data';
import type { HudMenuData } from '@rotp/hud';
import { dungeonName } from './dungeon-name';
import { gearLists } from './gear-lists';
import { itemLists } from './item-lists';
import { menuNumbers } from './menu-numbers';
import { passiveEntries } from './passive-entries';
import { questLists } from './quest-lists';
import { roleEntries } from './role-entries';
import { slotEntries } from './slot-entries';
import type { MenuGame, MenuI18n, MenuSource } from './menu-data.type';

const buildMenuData = (game: MenuGame, i18n: MenuI18n): HudMenuData => {
  const { items, bottles, shared } = game.inventory;
  const cells = buildItemCells(items, bottles, shared);
  const source: MenuSource = { game, i18n, cells };
  const lists: HudMenuData['lists'] = {
    ...itemLists(source), ...gearLists(source), ...questLists(source), passives: passiveEntries(source),
  };
  return {
    lists: { ...lists, slots: slotEntries(source, lists), roles: roleEntries(source, lists) },
    numbers: menuNumbers(source),
    texts: { dungeon_name: dungeonName(game.palaceIndex, i18n) },
  };
};

export { buildMenuData };
