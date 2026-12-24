/* @layer renderer-hud @kind logic */
import { LINES } from './hud-item-lines.constants';
import type { HudItemLines } from './hud-item-texts.type';
import { VARIANT_LINES } from './variant-lines.constants';

const tableIdOf = (id: string): string => (id.startsWith('bottle-') ? 'bottle' : id);

const hudItemLines = (id: string, amount: number): HudItemLines | null => {
  const tableId = tableIdOf(id);
  return VARIANT_LINES[tableId]?.[amount] ?? LINES[tableId] ?? null;
};

export { hudItemLines };
