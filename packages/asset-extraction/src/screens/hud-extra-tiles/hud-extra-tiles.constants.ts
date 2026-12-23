/* @layer shared-asset-extraction @kind constants */
const HUD_TILE_BYTES = 16;

const TILE_NUMBER_MASK = 0x3ff;

/** The port's BG3 tile that takes the first extra HUD tile while the item menu is open: the head of the dialogue text tiles. */
const PORT_EXTRA_FIRST_TILE = 0x180;

/** The extra HUD tiles the port has room for, which the core takes as one block of this exact size. */
const PORT_EXTRA_TILE_COUNT = 96;

export { HUD_TILE_BYTES, PORT_EXTRA_FIRST_TILE, PORT_EXTRA_TILE_COUNT, TILE_NUMBER_MASK };
