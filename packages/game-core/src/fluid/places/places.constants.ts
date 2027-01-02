/* @layer bridge-wasm @kind constants */
const SCREEN = 512;
const SCREENS_ACROSS = 8;

const LARGE_AREAS: ReadonlySet<number> = new Set([0x00, 0x03, 0x05, 0x18, 0x1b, 0x1e, 0x30, 0x35]);

const AHEAD = 96;

const MOST_FRAMES = 8;

const PIXEL = 4;

const LIGHT_PIXEL = 2;
const FIGURE_WORDS = 12;

const ACROSS_WORDS: readonly number[] = [4, 5, 9, 10];
const DOWN_WORDS: readonly number[] = [6, 7, 8];
const FLOOR_WORD = 8;
const SPAN_OF_WORD: Readonly<Record<number, readonly [from: number, to: number]>> = { 4: [4, 5], 5: [4, 5], 6: [4, 5], 7: [4, 5], 9: [9, 10], 10: [9, 10] };

const MOST_PICTURE_BYTES = 1024 * 992 * PIXEL;

const ROOM_PLACES = 0x1000;
const SPECIAL_PLACES = 0x80;
const ROOMS_ACROSS = 16;

const MOST_AT_ONCE = 8;

const FIRST_LINE = 1;
const WORLD_BIT = 0x40;
const WHOLE_VIEW = 2 ** 20;
const WHOLE_CLOUD = 256;
const VIEW = { width: 256, height: 224 } as const;
const NOTHING = { x: 0, y: 0, width: 0, height: 0 } as const;
const COVER_BY = { none: 0, plain: 1, lit: 2 } as const;

export { ACROSS_WORDS, AHEAD, COVER_BY, DOWN_WORDS, FIGURE_WORDS, FIRST_LINE, FLOOR_WORD, LARGE_AREAS, LIGHT_PIXEL, MOST_AT_ONCE, MOST_FRAMES, MOST_PICTURE_BYTES, NOTHING, PIXEL, ROOM_PLACES, ROOMS_ACROSS, SCREEN, SCREENS_ACROSS, SPAN_OF_WORD, SPECIAL_PLACES, VIEW, WHOLE_CLOUD, WHOLE_VIEW, WORLD_BIT };
