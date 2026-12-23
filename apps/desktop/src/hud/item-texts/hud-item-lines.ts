/* @layer renderer-hud @kind logic */
import { DUNGEON_LINES } from './dungeon-lines.constants';
import { GEAR_LINES } from './gear-lines.constants';
import type { HudItemLines, HudItemLineTable } from './hud-item-texts.type';
import { ITEM_LINES } from './item-lines.constants';
import { QUEST_LINES } from './quest-lines.constants';
import { VARIANT_LINES } from './variant-lines.constants';

const LINES: HudItemLineTable = { ...ITEM_LINES, ...GEAR_LINES, ...QUEST_LINES, ...DUNGEON_LINES };

const tableIdOf = (id: string): string => (id.startsWith('bottle-') ? 'bottle' : id);

const hudItemLines = (id: string, amount: number): HudItemLines | null => {
  const tableId = tableIdOf(id);
  return VARIANT_LINES[tableId]?.[amount] ?? LINES[tableId] ?? null;
};

export { hudItemLines };
