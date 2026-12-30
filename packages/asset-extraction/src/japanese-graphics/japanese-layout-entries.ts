/* @layer shared-asset-extraction @kind logic */
import type { RomData } from '../rom/rom-types';
import type { JaScreenAddressTable } from '../screens/addresses/ja.type';
import { extractJapaneseScreens } from '../screens/japanese/extract-japanese-screens';
import { JA_MENU_TILEMAP_SLOTS } from '../screens/japanese/japanese-screens.constants';
import { SELECT_FILE_TABLES } from '../screens/screens.constants';
import { JA_GFX_LAYOUT_MAP_BASE, JA_GFX_LAYOUT_STRIPES_BASE } from './japanese-graphics.constants';
import type { JapaneseGraphicEntry } from './japanese-graphics.type';

const japaneseLayoutEntries = (rom: RomData, table: JaScreenAddressTable): JapaneseGraphicEntry[] => {
  const { menuTilemaps, selectFileStripes } = extractJapaneseScreens(rom, table);
  return [
    ...JA_MENU_TILEMAP_SLOTS.map((slot, i) => ({ id: JA_GFX_LAYOUT_MAP_BASE + i, bytes: menuTilemaps[slot] ?? new Uint8Array(0) })),
    ...SELECT_FILE_TABLES.map((name, i) => ({ id: JA_GFX_LAYOUT_STRIPES_BASE + i, bytes: Uint8Array.from(selectFileStripes[name]) })),
  ].filter(({ bytes }) => bytes.length > 0);
};

export { japaneseLayoutEntries };
