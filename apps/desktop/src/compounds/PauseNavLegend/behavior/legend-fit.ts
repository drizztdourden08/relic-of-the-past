/* @layer renderer-hud @kind logic */
import {
  DROP_ORDER, LEGEND_GLYPH, LEGEND_LEFT_RESERVE, LEGEND_MARGIN, MIN_PAIR_GAP,
} from '../PauseNavLegend.constants';
import type { LegendFit, NavLegendEntry } from '../PauseNavLegend.type';
import { lineGap } from './line-gap';
import { splitLines } from './split-lines';

const legendFit = (entries: readonly NavLegendEntry[], width: number): LegendFit => {
  const room = width - LEGEND_LEFT_RESERVE - 2 * LEGEND_MARGIN;
  const pairGap = lineGap(entries, LEGEND_GLYPH, room);
  if (pairGap >= MIN_PAIR_GAP) return { lines: [entries], pairGap, glyph: LEGEND_GLYPH };

  const stacked = splitLines(entries, room);
  if (stacked.pairGap >= MIN_PAIR_GAP) return stacked;

  const dropped = DROP_ORDER.find((id) => entries.some((entry) => entry.id === id));
  if (dropped === undefined) return { ...stacked, pairGap: MIN_PAIR_GAP };
  return legendFit(entries.filter((entry) => entry.id !== dropped), width);
};

export { legendFit };
