/* @layer shared-storage @kind logic */
import { SPRITE_SHEET_COLUMNS } from '@rotp/hub-contracts';
import { encodePng } from '../png/encode-png';
import type { RgbaPicture } from '../png/png.type';
import { SPRITE_CELL_SIZE, SPRITE_SHEET_WIDTH } from '../sprite-pack.constants';
import { pixelOfHex } from './pixel-of-hex';
import { RGBA_CHANNELS } from './sheet.constants';
import type { DrawnSheet, SheetDrawing } from './sheet.type';

const drawCell = (picture: RgbaPicture, slot: number, pixels: Uint8Array, colors: readonly number[][]): void => {
  const left = (slot % SPRITE_SHEET_COLUMNS) * SPRITE_CELL_SIZE;
  const top = Math.floor(slot / SPRITE_SHEET_COLUMNS) * SPRITE_CELL_SIZE;
  pixels.forEach((index, at) => {
    const color = colors[index - 1];
    if (!color) return;
    const row = top + Math.floor(at / SPRITE_CELL_SIZE);
    picture.rgba.set(color, (row * picture.width + left + (at % SPRITE_CELL_SIZE)) * RGBA_CHANNELS);
  });
};

const sheetOfCells = ({ target, cells, colorsOf }: SheetDrawing): DrawnSheet | null => {
  const drawn = target.cells.filter(({ id }) => cells[id] !== undefined);
  const height = Math.max(1, Math.ceil(drawn.length / SPRITE_SHEET_COLUMNS)) * SPRITE_CELL_SIZE;
  const rgba = new Uint8Array(SPRITE_SHEET_WIDTH * height * RGBA_CHANNELS);
  const picture = { width: SPRITE_SHEET_WIDTH, height, rgba };
  for (const [slot, { id, palette }] of drawn.entries()) {
    const colors = colorsOf(palette);
    const pixels = cells[id];
    if (!colors || !pixels) return null;
    drawCell(picture, slot, pixels, colors.map(pixelOfHex));
  }
  return { cells: drawn.map(({ id }) => id), sheet: encodePng(picture) };
};

export { sheetOfCells };
