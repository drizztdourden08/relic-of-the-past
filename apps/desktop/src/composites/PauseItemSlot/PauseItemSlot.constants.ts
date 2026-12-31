/* @layer renderer-hud @kind constants */
const SLOT_SPRITES: Record<number, Record<number, string>> = {
  0:  { 1: 'hud-bow-no-arrows', 2: 'hud-bow', 3: 'hud-silver-bow', 4: 'hud-silver-bow' },
  1:  { 1: 'hud-blue-boomerang', 2: 'hud-red-boomerang' },
  2:  { 1: 'hud-hookshot' },
  3:  { 1: 'hud-bombs' },
  4:  { 1: 'hud-mushroom', 2: 'hud-magic-powder' },
  5:  { 1: 'hud-fire-rod' },
  6:  { 1: 'hud-ice-rod' },
  7:  { 1: 'hud-bombos' },
  8:  { 1: 'hud-ether' },
  9:  { 1: 'hud-quake' },
  10: { 1: 'hud-lamp' },
  11: { 1: 'hud-hammer' },
  12: { 1: 'hud-shovel', 2: 'hud-flute', 3: 'hud-flute' },
  13: { 1: 'hud-bug-net' },
  14: { 1: 'hud-book-of-mudora' },
  15: { 2: 'hud-bottle', 3: 'hud-bottle-red', 4: 'hud-bottle-green', 5: 'hud-bottle-blue', 6: 'hud-bottle-fairy', 7: 'hud-bottle-bee', 8: 'hud-bottle-good-bee' },
  16: { 1: 'hud-cane-of-somaria' },
  17: { 1: 'hud-cane-of-byrna' },
  18: { 1: 'hud-cape' },
  19: { 1: 'hud-magic-mirror', 2: 'hud-magic-mirror' },
};

const BRACKET_FROM = 8;
const BRACKET_TO = 24;

export { BRACKET_FROM, BRACKET_TO, SLOT_SPRITES };
