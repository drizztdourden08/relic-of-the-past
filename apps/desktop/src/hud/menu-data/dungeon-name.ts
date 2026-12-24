/* @layer renderer-hud @kind logic */
import { dungeonForPalaceIndex } from '@rotp/game-data';
import { hudItemTexts } from '../item-texts';
import { NO_PALACE } from './menu-data.constants';
import type { MenuI18n } from './menu-data.type';

const dungeonName = (palaceIndex: number, i18n: MenuI18n): string => {
  if (palaceIndex === NO_PALACE) return '';
  const dungeon = dungeonForPalaceIndex(palaceIndex);
  if (!dungeon) return '';
  const id = `dungeon-${Number(dungeon.id.replace('dungeon-', ''))}`;
  return hudItemTexts(id, i18n)?.name ?? '';
};

export { dungeonName };
