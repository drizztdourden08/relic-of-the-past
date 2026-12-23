/* @layer renderer-hud @kind logic */
import type { HudMenuData, HudMenuEntry } from '@rotp/hud';
import { hudItemTexts } from '../item-texts';
import { buildEntry } from './build-entry';
import { flag } from './flag';
import {
  CRYSTAL_DUNGEONS, DUNGEON_ITEMS, EMPTY_CRYSTAL, EMPTY_PENDANT, FILLED_CRYSTAL, PENDANTS,
} from './menu-data.constants';
import type { MenuSource } from './menu-data.type';

const pendantEntries = ({ game, i18n }: MenuSource): HudMenuEntry[] => PENDANTS.map(({ color, bit }) => {
  const held = (game.dungeonProgress.pendants & bit) !== 0;
  const picture = held ? `pause-pendant-${color}` : EMPTY_PENDANT;
  return buildEntry({ id: `pendant-${color}`, i18n, picture, numbers: { owned: flag(held) } });
});

const crystalEntries = ({ game, i18n }: MenuSource): HudMenuEntry[] => CRYSTAL_DUNGEONS.map((dungeon, index) => {
  const held = (game.dungeonProgress.crystals & (1 << index)) !== 0;
  const entry = buildEntry({
    id: `crystal-${index + 1}`, i18n, picture: held ? FILLED_CRYSTAL : EMPTY_CRYSTAL, numbers: { owned: flag(held) },
  });
  const place = game.prizesShuffled ? null : hudItemTexts(`dungeon-${dungeon}`, i18n);
  return place ? { ...entry, texts: { ...entry.texts, name: place.name } } : entry;
});

const dungeonItemEntries = ({ game, i18n }: MenuSource): HudMenuEntry[] => DUNGEON_ITEMS.map((id, index) => {
  const cell = game.dungeonItems[index];
  return buildEntry({ id, i18n, picture: cell?.sprite ?? '', numbers: { owned: flag(Boolean(cell?.owned)) } });
});

const questLists = (source: MenuSource): HudMenuData['lists'] => ({
  pendants: pendantEntries(source),
  crystals: crystalEntries(source),
  'dungeon-items': dungeonItemEntries(source),
});

export { questLists };
