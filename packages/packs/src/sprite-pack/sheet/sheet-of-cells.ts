/* @layer shared-storage @kind logic */
import { SPRITE_SHEET_COLUMNS } from '@rotp/hub-contracts';
import { encodePng } from '../png/encode-png';
import type { RgbaPicture } from '../png/png.type';
import { SPRITE_CELL_SIZE, SPRITE_SHEET_WIDTH } from '../sprite-pack.constants';
import type { DrawnSheet, SheetDrawing } from './sheet.type';

const RGBA = 4;

const HEX = 16;

const SOLID = 255;

const pixelOf = (hex: string): number[] => {
  const value = Number.parseInt(hex.slice(1), HEX);
  return [(value >> 16) & SOLID, (value >> 8) & SOLID, value & SOLID, SOLID];
};

const drawCell = (picture: RgbaPicture, slot: number, pixels: Uint8Array, colors: readonly number[][]): void => {
  const left = (slot % SPRITE_SHEET_COLUMNS) * SPRITE_CELL_SIZE;
  const top = Math.floor(slot / SPRITE_SHEET_COLUMNS) * SPRITE_CELL_SIZE;
  pixels.forEach((index, at) => {
    const color = colors[index - 1];
    if (!color) return;
    const row = top + Math.floor(at / SPRITE_CELL_SIZE);
    picture.rgba.set(color, (row * picture.width + left + (at % SPRITE_CELL_SIZE)) * RGBA);
  });
};

const sheetOfCells = ({ target, cells, colorsOf }: SheetDrawing): DrawnSheet | null => {
  const drawn = target.cells.filter(({ id }) => cells[id] !== undefined);
  const height = Math.max(1, Math.ceil(drawn.length / SPRITE_SHEET_COLUMNS)) * SPRITE_CELL_SIZE;
  const picture = { width: SPRITE_SHEET_WIDTH, height, rgba: new Uint8Array(SPRITE_SHEET_WIDTH * height * RGBA) };
  for (const [slot, { id, palette }] of drawn.entries()) {
    const colors = colorsOf(palette);
    const pixels = cells[id];
    if (!colors || !pixels) return null;
    drawCell(picture, slot, pixels, colors.map(pixelOf));
  }
  return { cells: drawn.map(({ id }) => id), sheet: encodePng(picture) };
};

export { sheetOfCells };
