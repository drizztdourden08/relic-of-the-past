/* @layer renderer-hud @kind logic */
import { textColumns } from '../../../composites/PauseText';
import { GLYPH_GAP, LEGEND_TEXT } from '../PauseNavLegend.constants';
import type { NavLegendEntry } from '../PauseNavLegend.type';

const entryWidth = ({ glyphs, fallback, verb }: NavLegendEntry, glyph: number): number => {
  const keys = glyphs.length > 0 ? glyphs.length * glyph : textColumns(fallback) * LEGEND_TEXT;
  const parts = Math.max(glyphs.length, 1) + 1;
  return keys + textColumns(verb) * LEGEND_TEXT + (parts - 1) * GLYPH_GAP;
};

export { entryWidth };
