/* @layer renderer-hud @kind logic */
import type { HudItemLines } from './hud-item-texts.type';
import { ITEM_LINES } from './item-lines.constants';
import { VARIANT_LINES } from './variant-lines.constants';

const tableIdOf = (id: string): string => (id.startsWith('bottle-') ? 'bottle' : id);

const hudItemLines = (id: string, amount: number): HudItemLines | null => {
  const tableId = tableIdOf(id);
  return VARIANT_LINES[tableId]?.[amount] ?? ITEM_LINES[tableId] ?? null;
};

export { hudItemLines };
