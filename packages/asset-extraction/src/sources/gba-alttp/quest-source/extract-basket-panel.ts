/* @layer shared-asset-extraction @kind logic */
import { decompressGbaLz77 } from '../../../compression/gba-lz77';
import { decodeGbaPacked4bppTile, encodeSnesPlanar4bppTile } from '../../../graphics/gba-native';
import { gbaAddressToOffset } from '../../../rom/gba-rom';
import type { GbaRomReader } from '../../../rom/gba-rom';
import {
  BASKET_BLACK, BASKET_COLOURS, BASKET_COLOUR_BYTES, BASKET_CONTENT_BYTES, BASKET_CONTENT_CELLS, BASKET_CONTENT_COUNT,
  BASKET_CONTENT_FIRST_TILE, BASKET_CONTENT_SHEET, BASKET_CONTENT_TABLE, BASKET_FIRST_PIXEL, BASKET_FRAME_FIRST_TILE,
  BASKET_FRAME_SHEET, BASKET_FRAME_WORDS, BASKET_LAST_PIXEL, BASKET_RAISED_BY, BASKET_WORD_MIRROR, BASKET_WORD_TILE,
} from './basket-panel.constants';
import type { GbaBasketPanel } from './quest-source.type';

const TILE_SIDE = 8;
const TILE_BYTES = 32;
const SIDE_TILES = 4;
const SIDE_PIXELS = SIDE_TILES * TILE_SIDE;

type TileSheet = { firstTile: number; data: Uint8Array };

const openSheet = (rom: GbaRomReader, address: number, firstTile: number): TileSheet =>
  ({ firstTile, data: decompressGbaLz77(rom, gbaAddressToOffset(address)).data });

const paintTile = (canvas: Uint8Array, sheet: TileSheet, word: number, [column, row]: readonly [number, number]): void => {
  const pixels = decodeGbaPacked4bppTile(sheet.data, ((word & BASKET_WORD_TILE) - sheet.firstTile) * TILE_BYTES);
  pixels.forEach((colour, at) => {
    const across = at % TILE_SIDE;
    const x = column * TILE_SIDE + (word & BASKET_WORD_MIRROR ? TILE_SIDE - 1 - across : across);
    canvas[(row * TILE_SIDE + (at - across) / TILE_SIDE) * SIDE_PIXELS + x] = colour === 0 ? BASKET_BLACK : colour;
  });
};

const isBasketPixel = (x: number, y: number): boolean =>
  Math.min(x, y) >= BASKET_FIRST_PIXEL && Math.max(x, y) <= BASKET_LAST_PIXEL;

const basketAlone = (canvas: Uint8Array): Uint8Array => canvas.map((_, at) => {
  const x = at % SIDE_PIXELS;
  const y = (at - x) / SIDE_PIXELS + BASKET_RAISED_BY;
  return isBasketPixel(x, y) ? canvas[y * SIDE_PIXELS + x] ?? BASKET_BLACK : BASKET_BLACK;
});

const canvasTile = (canvas: Uint8Array, tile: number): Buffer => {
  const column = tile % SIDE_TILES;
  const top = (tile - column) / SIDE_TILES * TILE_SIDE;
  const rows = Array.from({ length: TILE_SIDE }, (_, y) => {
    const from = (top + y) * SIDE_PIXELS + column * TILE_SIDE;
    return [...canvas.subarray(from, from + TILE_SIDE)];
  });
  return encodeSnesPlanar4bppTile(Uint8Array.from(rows.flat()));
};

const extractBasketPanel = (rom: GbaRomReader): GbaBasketPanel => {
  const frame = openSheet(rom, BASKET_FRAME_SHEET, BASKET_FRAME_FIRST_TILE);
  const contents = openSheet(rom, BASKET_CONTENT_SHEET, BASKET_CONTENT_FIRST_TILE);
  const pictures = Array.from({ length: BASKET_CONTENT_COUNT }, (_, content) => {
    const canvas = new Uint8Array(SIDE_PIXELS * SIDE_PIXELS);
    BASKET_FRAME_WORDS.forEach((words, row) => words.forEach((word, column) => {
      if (word !== 0) paintTile(canvas, frame, word, [column, row]);
    }));
    const record = BASKET_CONTENT_TABLE + (content + 1) * BASKET_CONTENT_BYTES;
    BASKET_CONTENT_CELLS.forEach((cell, at) => paintTile(canvas, contents, rom.romWord(record + at * 2), cell));
    const basket = basketAlone(canvas);
    return Buffer.concat(Array.from({ length: SIDE_TILES * SIDE_TILES }, (__, tile) => canvasTile(basket, tile)));
  });
  return { colours: rom.romSlice(BASKET_COLOURS, BASKET_COLOUR_BYTES), pictures };
};

export { extractBasketPanel };
