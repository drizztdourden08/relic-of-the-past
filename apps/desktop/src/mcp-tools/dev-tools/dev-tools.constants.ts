/* @layer renderer-app @kind constants */
const CORE_NOT_RUNNING = 'the game core is not running; load a game first';

const SPACE_OPTIONS = [
  { value: 'ram', label: 'work RAM, 0x00000 to 0x1FFFF' },
  { value: 'save', label: 'save block of the file in play, 0x000 to 0x4FF' },
] as const;

const FACING_OPTIONS = [
  { value: 'up', label: 'up' },
  { value: 'down', label: 'down' },
  { value: 'left', label: 'left' },
  { value: 'right', label: 'right' },
] as const;

const UNIT_OPTIONS = [
  { value: 'px', label: 'pixels from the top-left corner of the screen' },
  { value: 'tile', label: '8 px tiles from the top-left corner of the screen' },
  { value: 'world', label: 'world pixels, as rotp_game_state and the lists report them' },
] as const;

const LAYER_OPTIONS = [
  { value: 'upper', label: 'upper floor layer' },
  { value: 'lower', label: 'lower floor layer' },
] as const;

const WORLD_OPTIONS = [
  { value: 'light', label: 'light world' },
  { value: 'dark', label: 'dark world' },
] as const;

const WIDTH_OPTIONS = [
  { value: 1, label: 'one byte' },
  { value: 2, label: 'a little-endian word' },
] as const;

const HUD_SPANS = [
  { space: 'ram', first: 0x202, last: 0x202 },
  { space: 'ram', first: 0xf340, last: 0xf37b },
  { space: 'save', first: 0x340, last: 0x37b },
] as const;

const MAX_PRESS_FRAMES = 3600;
const MAX_READ_BYTES = 0x1000;
const BYTE_MAX = 0xff;
const WORD_MAX = 0xffff;
const WORD_BYTES = 2;
const HIGH_BYTE_SHIFT = 8;

const HEX_PAIR = /^[0-9a-f]{2}$/i;
const BYTE_HEX_DIGITS = 2;
const NUMBER_TEXT = /^-?(0x[0-9a-f]+|\d+)$/i;

const BUTTON_NAMES = 'B Y Select Start Up Down Left Right A X L R';

const NO_TARGET = 'pass screen, or actor or check to stand in front of one; rotp_game_state gives the current screen id';
const NO_SPACE = 'space is ram or save';
const NO_ADDRESS = 'address is a number, decimal or 0x hex, such as 0x10';

export {
  BUTTON_NAMES, BYTE_HEX_DIGITS, BYTE_MAX, CORE_NOT_RUNNING, FACING_OPTIONS, HEX_PAIR, HIGH_BYTE_SHIFT, HUD_SPANS,
  LAYER_OPTIONS, MAX_PRESS_FRAMES, MAX_READ_BYTES, NO_ADDRESS, NO_SPACE, NO_TARGET, NUMBER_TEXT, SPACE_OPTIONS,
  UNIT_OPTIONS, WIDTH_OPTIONS, WORD_BYTES, WORD_MAX, WORLD_OPTIONS,
};
