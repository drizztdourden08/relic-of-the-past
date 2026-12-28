/* @layer shared-asset-extraction @kind logic */
import { convertGbaSheetToSnes4bpp } from '../../../graphics/gba-native';
import type { GbaRomReader } from '../../../rom/gba-rom';
import {
  ANIMATED_SLOT_6_FIRST_TILE, AUX_SLOT_COUNT, AUX_TILESET_TABLE, BG_SHEET_POINTER_TABLE, FIRST_AUX_SLOT,
  PATCH_HEADER_BYTES, POINTER_BYTES, TILES_PER_SHEET, TILE_BYTES, UNUSED_SHEET,
} from './graphics-source.constants';
import { loadPalaceSheet } from './load-palace-sheet';

const auxSheet = (rom: GbaRomReader, auxSet: number, slot: number): number =>
  rom.romByte(AUX_TILESET_TABLE + auxSet * AUX_SLOT_COUNT + slot);

const patchRecord = (rom: GbaRomReader, sheet: number, slot: number): Buffer => {
  const firstTile = (FIRST_AUX_SLOT + slot) * TILES_PER_SHEET;
  const tileCount = Math.min(firstTile + TILES_PER_SHEET, ANIMATED_SLOT_6_FIRST_TILE) - firstTile;
  const pixels = convertGbaSheetToSnes4bpp(loadPalaceSheet(rom, rom.romUint32(BG_SHEET_POINTER_TABLE + sheet * POINTER_BYTES)));
  const head = Buffer.alloc(PATCH_HEADER_BYTES);
  head.writeUInt16LE(firstTile, 0);
  head.writeUInt16LE(tileCount, 2);
  return Buffer.concat([head, pixels.subarray(0, tileCount * TILE_BYTES)]);
};

const extractRoomTilePatches = (rom: GbaRomReader, auxSet: number, sharedAuxSet: number): Buffer => {
  const records: Buffer[] = [];
  for (let slot = 0; slot < AUX_SLOT_COUNT; slot++) {
    const sheet = auxSheet(rom, auxSet, slot);
    if (sheet === auxSheet(rom, sharedAuxSet, slot)) continue;
    if (sheet === UNUSED_SHEET) throw new Error(`Aux set ${auxSet} leaves slot ${slot} to a main sheet the shared block does not hold`);
    records.push(patchRecord(rom, sheet, slot));
  }
  return Buffer.concat(records);
};

export { extractRoomTilePatches };
