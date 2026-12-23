/* @layer renderer-hud @kind logic */
import { PAIR_GAP } from '../PauseNavLegend.constants';
import type { NavLegendEntry } from '../PauseNavLegend.type';
import { entryWidth } from './entry-width';

const lineGap = (line: readonly NavLegendEntry[], glyph: number, room: number): number => {
  const spare = line.reduce((left, entry) => left - entryWidth(entry, glyph), room);
  if (line.length < 2) return spare < 0 ? spare : PAIR_GAP;
  return Math.min(PAIR_GAP, Math.floor(spare / (line.length - 1)));
};

export { lineGap };
