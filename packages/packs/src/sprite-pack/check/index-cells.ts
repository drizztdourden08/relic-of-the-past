/* @layer shared-storage @kind logic */
import type { TargetCell } from '@rotp/game-data';
import { SPRITE_SHEET_COLUMNS } from '@rotp/hub-contracts';
import type { RgbaPicture } from '../png/png.type';
import { SPRITE_CELL_SIZE } from '../sprite-pack.constants';
import { colorWord } from './color-word';
import { hexWord } from './hex-word';
import type { CheckedCell } from './sprite-check.type';
import { SpriteRefused } from './sprite-refused';
import { RGBA, SOLID_FROM } from './index-cells.constants';

const indexCell = (picture: RgbaPicture, slot: number, words: readonly number[]): Uint8Array | null => {
  const left = (slot % SPRITE_SHEET_COLUMNS) * SPRITE_CELL_SIZE;
  const top = Math.floor(slot / SPRITE_SHEET_COLUMNS) * SPRITE_CELL_SIZE;
  const pixels = new Uint8Array(SPRITE_CELL_SIZE * SPRITE_CELL_SIZE);
  for (let at = 0; at < pixels.length; at += 1) {
    const from = ((top + Math.floor(at / SPRITE_CELL_SIZE)) * picture.width + left + (at % SPRITE_CELL_SIZE)) * RGBA;
    const [red = 0, green = 0, blue = 0, alpha = 0] = picture.rgba.subarray(from, from + RGBA);
    const index = alpha < SOLID_FROM ? 0 : words.indexOf(colorWord(red, green, blue)) + 1;
    if (alpha >= SOLID_FROM && index === 0) return null;
    pixels[at] = index;
  }
  return pixels;
};

const indexCells = (
  picture: RgbaPicture,
  cells: readonly TargetCell[],
  colorsOf: (palette: string) => readonly string[],
): CheckedCell[] =>
  cells.map((cell, slot) => {
    const pixels = indexCell(picture, slot, colorsOf(cell.palette).map(hexWord));
    if (!pixels) throw new SpriteRefused('too-many-colours', cell.id);
    return { id: cell.id, pixels };
  });

export { indexCells };
