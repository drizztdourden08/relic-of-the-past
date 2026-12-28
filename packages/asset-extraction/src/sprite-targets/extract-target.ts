/* @layer shared-asset-extraction @kind logic */
import { spriteSourceOf } from '../item-sprites/sources';
import type { RomData } from '../rom/rom-types';
import type { ExtractedTarget, TargetArt } from './extract-target.type';
import { readCell } from './read-cell';
import { readPaletteColors } from './read-palette-colors';

const extractTarget = (rom: RomData, art: TargetArt): ExtractedTarget => {
  const source = spriteSourceOf(rom);
  const sheets = new Map<number, Uint8Array>();
  const sheetOf = (sheet: number): Uint8Array => {
    const known = sheets.get(sheet);
    if (known) return known;
    const bytes = source.readSheet('spr', sheet);
    sheets.set(sheet, bytes);
    return bytes;
  };
  return {
    cells: art.cells.map((cell) => ({ id: cell.id, pixels: readCell(cell.source, sheetOf) })),
    palettes: art.palettes.map((palette) => ({
      id: palette.id,
      at: palette.source.at,
      colors: readPaletteColors(source, palette.source),
    })),
  };
};

export { extractTarget };
