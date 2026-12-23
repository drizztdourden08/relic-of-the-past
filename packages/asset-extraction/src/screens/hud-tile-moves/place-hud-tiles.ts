/* @layer shared-asset-extraction @kind logic */
import { lzDecompressWithLen } from '../../asset-builder';
import { storeLz } from '../../compression/store-lz';
import type { RomData } from '../../rom/rom-types';
import { readSheetPointer } from '../read-sheet-pointers';
import type { ScreenAddressTable, SheetOverride } from '../screen-payload.type';
import { HUD_SHEET_TILES, HUD_SHEETS_IN_TILE_ORDER, HUD_TILE_BYTES } from './hud-tile-moves.constants';

/** The HUD sheet with the moved tiles written into their free tiles, or the sheet as read when none lands in it. */
const placeHudTiles = (
  rom: RomData,
  table: Pick<ScreenAddressTable, 'hudTileMoves' | 'sheetPointers'>,
  sheet: SheetOverride,
): SheetOverride => {
  const firstTile = HUD_SHEETS_IN_TILE_ORDER.indexOf(sheet.index) * HUD_SHEET_TILES;
  const moves = (table.hudTileMoves ?? []).filter(({ to }) => to >= firstTile && to < firstTile + HUD_SHEET_TILES);
  if (sheet.kind !== 'spr' || moves.length === 0) return sheet;
  const address = readSheetPointer(rom, table.sheetPointers.spr, sheet.index);
  const tiles = Uint8Array.from(lzDecompressWithLen(rom, address).data);
  for (const { address: source, to } of moves) {
    tiles.set(rom.getBytes(source, HUD_TILE_BYTES), (to - firstTile) * HUD_TILE_BYTES);
  }
  return { ...sheet, data: storeLz(tiles) };
};

export { placeHudTiles };
