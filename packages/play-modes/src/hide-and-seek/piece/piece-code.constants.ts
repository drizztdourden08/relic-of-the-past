/* @layer package @kind constants */
const PIECE_HEAD_BYTES = 8;
const COLOUR_BYTES = 3;
const PIXEL_BYTES = 4;
const RED_AT = 2;
const OPAQUE = 0xff;
const MAX_COLOURS = 256;
const MAX_SIDE = 1100;
const COLOUR_MASKS = [0xffffff, 0xf8f8f8, 0xf0f0f0, 0xe0e0e0, 0xc0c0c0] as const;
const SQUEEZE = 'deflate';

const EVERY_MS = 200;
const BYTES_PER_SECOND = 32 * 1024;
const STILL_ALIVE_MS = 2000;

export {
  BYTES_PER_SECOND, COLOUR_BYTES, COLOUR_MASKS, EVERY_MS, MAX_COLOURS, MAX_SIDE, OPAQUE, PIECE_HEAD_BYTES, PIXEL_BYTES, RED_AT, SQUEEZE, STILL_ALIVE_MS,
};
