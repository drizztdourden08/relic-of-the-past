/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../rom/gba-rom';
import { COLOUR_BYTES, HALF_ROW_COLOURS, OBJ_PALETTE_ROWS } from './second-cartridge-palettes.constants';

const objPaletteRecords = (rom: GbaRomReader): Buffer => Buffer.concat(OBJ_PALETTE_ROWS.flatMap(({ row, halves }) => [
  Buffer.from([row]),
  ...halves.flatMap(address => [Buffer.alloc(COLOUR_BYTES), rom.romSlice(address, HALF_ROW_COLOURS * COLOUR_BYTES)]),
]));

export { objPaletteRecords };
