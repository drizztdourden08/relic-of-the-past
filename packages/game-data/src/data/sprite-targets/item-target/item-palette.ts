/* @layer shared-game @kind logic */
import type { TargetPalette } from '../types';
import { GEAR_BASE, GEAR_ROW, ITEM_PALETTE, MAIN_ROW_COLORS, SHIELD_COLORS, SWORD_COLORS } from './item-target.constants';
import type { GearColors } from './item-target.type';

const itemPalette = (row: number, gear?: GearColors): TargetPalette => {
  const base = { id: ITEM_PALETTE, label: 'Colors', followsGame: true, everyRow: true } as const;
  if (!gear) return { ...base, row, source: { table: 'spriteMain', first: (row - 1) * MAIN_ROW_COLORS, count: MAIN_ROW_COLORS, at: 1 } };
  return {
    ...base,
    row: GEAR_ROW,
    source: GEAR_BASE,
    more: [
      { table: 'sword', first: gear.sword * SWORD_COLORS.count, ...SWORD_COLORS },
      { table: 'shield', first: gear.shield * SHIELD_COLORS.count, ...SHIELD_COLORS },
    ],
  };
};

export { itemPalette };
