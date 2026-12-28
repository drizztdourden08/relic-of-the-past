/* @layer shared-asset-extraction @kind constants */
import type { TableRegion } from '../screen-payload.type';
import type { HudCells } from './patched-hud.type';

const HUD_LAYOUT: TableRegion = { address: 0x8dfe77, count: 165 };

const HUD_LIFE_ROW: TableRegion = { address: 0x8dfea3, count: 6 };

const HUD_LIFE_ROW_CELL = 22;

const EMPTY_HUD_CELL = 0x207f;

const US_HUD_LIFE_ROW: readonly number[] = [0x288b, 0x288f, 0x24ab, 0x24ac, 0x688f, 0x688b];

const US_HUD_CELLS: readonly HudCells[] = [
  { cell: 2, words: [0x2850, 0xa856, 0x2852, 0x285b, 0x285b, 0x285c] },
  { cell: 9, words: [0x3ca8] },
  { cell: 12, words: [0x2c88, 0x2c89] },
  { cell: 15, words: [0x20a7, 0x20a9] },
  { cell: 18, words: [0x2871] },
  { cell: HUD_LIFE_ROW_CELL, words: US_HUD_LIFE_ROW },
  { cell: 34, words: [0x2854, 0x2871, 0x2858] },
  { cell: 39, words: [0x285d] },
  { cell: 66, words: [0x2854, 0x304e, 0x2858] },
  { cell: 71, words: [0x285d] },
  { cell: 98, words: [0x2854, 0x305e, 0x2859, 0xa85b, 0xa85b, 0xa85c] },
  { cell: 130, words: [0x2854, 0x305e, 0x6854] },
  { cell: 162, words: [0xa850, 0x2856, 0xe850] },
];

export { EMPTY_HUD_CELL, HUD_LAYOUT, HUD_LIFE_ROW, HUD_LIFE_ROW_CELL, US_HUD_CELLS, US_HUD_LIFE_ROW };
