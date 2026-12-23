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
] as const;

const LAYER_OPTIONS = [
  { value: 'upper', label: 'upper floor layer' },
  { value: 'lower', label: 'lower floor layer' },
] as const;

const WORLD_OPTIONS = [
  { value: 'light', label: 'light world' },
  { value: 'dark', label: 'dark world' },
] as const;

const MAX_PRESS_FRAMES = 3600;
const MAX_READ_BYTES = 0x1000;
const BYTE_MAX = 0xff;
const WORD_MAX = 0xffff;

export {
  BYTE_MAX, CORE_NOT_RUNNING, FACING_OPTIONS, LAYER_OPTIONS, MAX_PRESS_FRAMES, MAX_READ_BYTES, SPACE_OPTIONS,
  UNIT_OPTIONS, WORD_MAX, WORLD_OPTIONS,
};
