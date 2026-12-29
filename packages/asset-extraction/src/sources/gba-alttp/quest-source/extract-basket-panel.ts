/* @layer shared-asset-extraction @kind logic */
import { decompressGbaLz77 } from '../../../compression/gba-lz77';
import { decodeGbaPacked4bppTile, encodeSnesPlanar4bppTile } from '../../../graphics/gba-native';
import { gbaAddressToOffset } from '../../../rom/gba-rom';
import type { GbaRomReader } from '../../../rom/gba-rom';
import {
  BASKET_BLACK, BASKET_COLOURS, BASKET_COLOUR_BYTES, BASKET_CONTENT_BYTES, BASKET_CONTENT_CELLS, BASKET_CONTENT_COUNT,
  BASKET_CONTENT_FIRST_TILE, BASKET_CONTENT_SHEET, BASKET_CONTENT_TABLE, BASKET_FIRST_PIXEL, BASKET_FRAME_FIRST_TILE,
  BASKET_FRAME_LEFT_TILES, BASKET_FRAME_SHEET, BASKET_LAST_PIXEL, BASKET_RAISED_BY, BASKET_SIDE_PIXELS, BASKET_SIDE_TILES,
  BASKET_TILE_BYTES, BASKET_TILE_SIDE, BASKET_WORD_MIRROR, BASKET_WORD_TILE,
} from './basket-panel.constants';
import type { GbaBasketPanel, GbaTileSheet } from './quest-source.type';

const openSheet = (rom: GbaRomReader, address: number, firstTile: number): GbaTileSheet =>
  ({ firstTile, data: decompressGbaLz77(rom, gbaAddressToOffset(address)).data });

const paintTile = (canvas: Uint8Array, sheet: GbaTileSheet, word: number, [column, row]: readonly [number, number]): void => {
  const pixels = decodeGbaPacked4bppTile(sheet.data, ((word & BASKET_WORD_TILE) - sheet.firstTile) * BASKET_TILE_BYTES);
  pixels.forEach((colour, at) => {
    const across = at % BASKET_TILE_SIDE;
    const x = column * BASKET_TILE_SIDE + (word & BASKET_WORD_MIRROR ? BASKET_TILE_SIDE - 1 - across : across);
    const y = row * BASKET_TILE_SIDE + (at - across) / BASKET_TILE_SIDE;
    canvas[y * BASKET_SIDE_PIXELS + x] = colour === 0 ? BASKET_BLACK : colour;
  });
};

const isBasketPixel = (x: number, y: number): boolean =>
  Math.min(x, y) >= BASKET_FIRST_PIXEL && Math.max(x, y) <= BASKET_LAST_PIXEL;

const basketAlone = (canvas: Uint8Array): Uint8Array => canvas.map((_, at) => {
  const x = at % BASKET_SIDE_PIXELS;
  const y = (at - x) / BASKET_SIDE_PIXELS + BASKET_RAISED_BY;
  return isBasketPixel(x, y) ? canvas[y * BASKET_SIDE_PIXELS + x] ?? BASKET_BLACK : BASKET_BLACK;
});

const canvasTile = (canvas: Uint8Array, tile: number): Buffer => {
  const column = tile % BASKET_SIDE_TILES;
  const top = (tile - column) / BASKET_SIDE_TILES * BASKET_TILE_SIDE;
  const rows = Array.from({ length: BASKET_TILE_SIDE }, (_, y) => {
    const from = (top + y) * BASKET_SIDE_PIXELS + column * BASKET_TILE_SIDE;
    return [...canvas.subarray(from, from + BASKET_TILE_SIDE)];
  });
  return encodeSnesPlanar4bppTile(Uint8Array.from(rows.flat()));
};

const extractBasketPanel = (rom: GbaRomReader): GbaBasketPanel => {
  const frame = openSheet(rom, BASKET_FRAME_SHEET, BASKET_FRAME_FIRST_TILE);
  const contents = openSheet(rom, BASKET_CONTENT_SHEET, BASKET_CONTENT_FIRST_TILE);
  const pictures = Array.from({ length: BASKET_CONTENT_COUNT }, (_, content) => {
    const canvas = new Uint8Array(BASKET_SIDE_PIXELS * BASKET_SIDE_PIXELS);
    BASKET_FRAME_LEFT_TILES.forEach((tiles, row) => tiles.forEach((tile, column) => {
      paintTile(canvas, frame, tile, [column, row]);
      paintTile(canvas, frame, tile | BASKET_WORD_MIRROR, [BASKET_SIDE_TILES - 1 - column, row]);
    }));
    const record = BASKET_CONTENT_TABLE + (content + 1) * BASKET_CONTENT_BYTES;
    BASKET_CONTENT_CELLS.forEach((cell, at) => paintTile(canvas, contents, rom.romWord(record + at * 2), cell));
    const basket = basketAlone(canvas);
    return Buffer.concat(Array.from({ length: BASKET_SIDE_TILES * BASKET_SIDE_TILES }, (__, tile) => canvasTile(basket, tile)));
  });
  return { colours: rom.romSlice(BASKET_COLOURS, BASKET_COLOUR_BYTES), pictures };
};

export { extractBasketPanel };
