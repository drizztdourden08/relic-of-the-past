/* @layer shared-asset-extraction @kind constants */
import type { ObjPaletteRow } from './second-cartridge-palettes.type';

const HALF_ROW_COLOURS = 7;

const COLOUR_BYTES = 2;

const OBJ_PALETTE_ROWS: readonly ObjPaletteRow[] = [
  { row: 4, halves: [0x083b56ee, 0x083b56fe] },
  { row: 6, halves: [0x083bdc3a, 0x083bdaaa] },
];

export { COLOUR_BYTES, HALF_ROW_COLOURS, OBJ_PALETTE_ROWS };
