/* @layer renderer-app @kind constants */
const DIG_GAME = { area: 0x68, bottom: 0xb18, onRam: 0x3fc, prizeRam: 0x1fe00, digsRam: 0x1fe01 } as const;
const SOIL_ATTR = 0x48;
const DUG_BLOCK = 0xdc9;
const DIG_NOTE = 'the prize has no fixed spot: every dig in soil not dug yet, north of y 2840, has a chance, a better one after '
  + 'many digs. position is the nearest such soil and dug the soil already used';

const BLOCK_SPAN = 32;

export { BLOCK_SPAN, DIG_GAME, DIG_NOTE, DUG_BLOCK, SOIL_ATTR };
