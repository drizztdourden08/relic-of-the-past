/* @layer renderer-hud @kind logic */
import { textColumns } from '../../../composites/PauseText';
import {
  GLYPH_GAP, LEGEND_GLYPH, LEGEND_LEFT_RESERVE, LEGEND_MARGIN, LEGEND_TEXT, MIN_PAIR_GAP, PAIR_GAP,
} from '../PauseNavLegend.constants';
import type { LegendFit, NavLegendEntry } from '../PauseNavLegend.type';

const entryWidth = ({ glyphs, fallback, verb }: NavLegendEntry): number => {
  const keys = glyphs.length > 0 ? glyphs.length * LEGEND_GLYPH : textColumns(fallback) * LEGEND_TEXT;
  const parts = Math.max(glyphs.length, 1) + 1;
  return keys + textColumns(verb) * LEGEND_TEXT + (parts - 1) * GLYPH_GAP;
};

const legendFit = (entries: readonly NavLegendEntry[], width: number): LegendFit => {
  const room = width - LEGEND_LEFT_RESERVE - 2 * LEGEND_MARGIN;
  const gaps = Math.max(entries.length - 1, 0);
  const words = entries.reduce((total, entry) => total + entryWidth(entry), 0);
  if (gaps === 0 || room <= 0) return { pairGap: PAIR_GAP, shrink: words > room && room > 0 ? room / words : 1 };
  const pairGap = Math.min(PAIR_GAP, Math.max(MIN_PAIR_GAP, Math.floor((room - words) / gaps)));
  const total = words + pairGap * gaps;
  return { pairGap, shrink: total > room ? room / total : 1 };
};

export { legendFit };
