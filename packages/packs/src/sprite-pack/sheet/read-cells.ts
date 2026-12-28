/* @layer shared-storage @kind logic */
import { drawnCells } from '../check/drawn-cells';
import { indexCells } from '../check/index-cells';
import type { CheckedCell } from '../check/sprite-check.type';
import { SpriteRefused } from '../check/sprite-refused';
import { readSheet } from './read-sheet';
import type { SheetSource } from './sheet.type';

const readCells = async ({ target, replacement, sheets, gamePalettes }: SheetSource): Promise<CheckedCell[]> => {
  const drawn = drawnCells(target, replacement);
  if (replacement.sheet === undefined) return [];
  const picture = await readSheet(sheets[replacement.sheet], drawn.length);
  return indexCells(picture, drawn, (palette) => {
    const colors = replacement.palettes[palette] ?? gamePalettes(target.id, palette);
    if (!colors) throw new SpriteRefused('no-palette', palette);
    return colors;
  });
};

export { readCells };
