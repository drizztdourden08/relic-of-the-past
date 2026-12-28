/* @layer renderer-components @kind logic */
import type { StudioReplacement } from '../SpriteStudio.type';
import { paletteRow } from './palette-row';
import type { StudioArt } from './studio-art.type';

const mergedArt = (game: StudioArt, replacement: StudioReplacement | undefined): StudioArt => {
  if (!replacement) return game;
  const rows = { ...game.rows };
  for (const [id, colors] of Object.entries(replacement.palettes)) rows[id] = paletteRow(colors, 1);
  return { cells: { ...game.cells, ...replacement.cells }, rows };
};

export { mergedArt };
