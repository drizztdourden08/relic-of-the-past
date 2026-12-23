/* @layer shared-asset-extraction @kind constants */
const HUD_TILE_BYTES = 16;

const HUD_SHEET_TILES = 0x80;

const HUD_SHEETS_IN_TILE_ORDER: readonly number[] = [106, 107, 105];

const TILE_NUMBER_MASK = 0x3ff;

export { HUD_SHEET_TILES, HUD_SHEETS_IN_TILE_ORDER, HUD_TILE_BYTES, TILE_NUMBER_MASK };
