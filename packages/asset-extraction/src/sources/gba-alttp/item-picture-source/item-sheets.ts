/* @layer shared-asset-extraction @kind logic */
import { decompressGbaLz77 } from '../../../compression/gba-lz77';
import { gbaAddressToOffset } from '../../../rom/gba-rom';
import type { GbaRomReader } from '../../../rom/gba-rom';
import { BG_SHEET_POINTER_TABLE, POINTER_BYTES } from '../graphics-source/graphics-source.constants';
import { ITEM_SHEETS } from './item-picture-source.constants';

const itemSheets = (rom: GbaRomReader): Uint8Array => Buffer.concat(ITEM_SHEETS.map(id =>
  decompressGbaLz77(rom, gbaAddressToOffset(rom.romUint32(BG_SHEET_POINTER_TABLE + id * POINTER_BYTES))).data));

export { itemSheets };
