/* @layer renderer-components @kind logic */
import type { ExtractedTarget } from '@rotp/asset-extraction';
import { paletteRow } from './palette-row';
import type { StudioArt } from './studio-art.type';

const gameArtOf = (extracted: ExtractedTarget): StudioArt => {
  const art: StudioArt = { cells: {}, rows: {} };
  for (const cell of extracted.cells) {
    if (cell.pixels) art.cells[cell.id] = cell.pixels;
  }
  for (const palette of extracted.palettes) art.rows[palette.id] = paletteRow(palette.colors, palette.at);
  return art;
};

export { gameArtOf };
