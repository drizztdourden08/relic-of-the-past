/* @layer shared-game @kind constants */
import type { PaletteSource } from '@rotp/asset-extraction';

const CELL_SIZE = 8;

const ITEM_PALETTE = 'main';

const HELD_POSE = 'held';

const HELD_COLUMNS = 2;

const WIDE_QUARTERS: readonly number[] = [0, 1, 2, 3];

const NARROW_QUARTERS: readonly number[] = [0, 2];

const TILE_ROW = 16;

const SHOP_SHEET = 0x5a;

const HEX = 16;

const MAIN_ROW_COLORS = 15;

const GEAR_ROW = 5;

const GEAR_BASE: PaletteSource = { table: 'spriteAux1', first: 0, count: 7, at: 1 };

const SWORD_COLORS = { count: 3, at: 9 } as const;

const SHIELD_COLORS = { count: 4, at: 12 } as const;

export {
  CELL_SIZE, GEAR_BASE, GEAR_ROW, HELD_COLUMNS, HELD_POSE, HEX, ITEM_PALETTE, MAIN_ROW_COLORS, NARROW_QUARTERS, SHIELD_COLORS, SHOP_SHEET, SWORD_COLORS, TILE_ROW,
  WIDE_QUARTERS,
};
