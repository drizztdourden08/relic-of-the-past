/* @layer shared-asset-extraction @kind logic */
import { SELECT_FILE_TABLES } from '../screens/screens.constants';
import type { SelectFileTable } from '../screens/screen-payload.type';
import { JA_GFX_LAYOUT_MAP_BASE, JA_GFX_LAYOUT_STRIPES_BASE } from './japanese-graphics.constants';
import type { JapaneseGraphicEntry, JapaneseLayoutSource } from './japanese-graphics.type';

const MAPS = ['name', 'select', 'copy', 'erase'] as const;

const japaneseLayoutOfPack = (entries: readonly JapaneseGraphicEntry[]): JapaneseLayoutSource | null => {
  const bytesOf = (id: number): Uint8Array | undefined => entries.find((entry) => entry.id === id)?.bytes;
  const maps = MAPS.map((_, i) => bytesOf(JA_GFX_LAYOUT_MAP_BASE + i));
  const [name, select, copy, erase] = maps;
  if (!name || !select || !copy || !erase) return null;
  const stripes = Object.fromEntries(SELECT_FILE_TABLES.map((table, i) => [table, bytesOf(JA_GFX_LAYOUT_STRIPES_BASE + i) ?? new Uint8Array(0)]));
  return { maps: { name, select, copy, erase }, stripes: stripes as Record<SelectFileTable, Uint8Array> };
};

export { japaneseLayoutOfPack };
