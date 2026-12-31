/* @layer packages @kind constants */
const MOST_PEOPLE = 28;
const PERSON_WIDTH = 16;
const PERSON_HEIGHTS = [16, 24, 32] as const;
const MOST_FRAMES = 4;
const MOST_COLOURS = 15;
const PERSON_FILE_BYTES = 16 * 1024;
const PICTURE_BYTES = 256 * 1024;

const WAYS_IN_FILE = ['down', 'up', 'left', 'right'] as const;
const WAY_CODES = { right: 0, left: 1, down: 2, up: 3 } as const;

const FRAMES_ACROSS = 8;
const TILES_ACROSS = 16;
const TILE_PIXELS = 8;
const TILE_BYTES = 32;
const ALPHA_SEEN = 128;

const PERSON_TYPE = 0x03;
const PERSON_BYTES = 8;
const LOW_CODES = 7;

export {
  ALPHA_SEEN, FRAMES_ACROSS, LOW_CODES, MOST_COLOURS, MOST_FRAMES, MOST_PEOPLE, PERSON_BYTES, PERSON_FILE_BYTES, PERSON_HEIGHTS, PERSON_TYPE,
  PERSON_WIDTH, PICTURE_BYTES, TILE_BYTES, TILE_PIXELS, TILES_ACROSS, WAY_CODES, WAYS_IN_FILE,
};
