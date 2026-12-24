/* @layer renderer-hud @kind logic */
import { MIN_PAIR_GAP, STACKED_GLYPH } from '../PauseNavLegend.constants';
import type { LegendFit, NavLegendEntry } from '../PauseNavLegend.type';
import { entryWidth } from './entry-width';
import { lineGap } from './line-gap';

const lineWidth = (line: readonly NavLegendEntry[]): number =>
  line.reduce((total, entry) => total + entryWidth(entry, STACKED_GLYPH) + MIN_PAIR_GAP, 0);

const widest = (lines: LegendFit['lines']): number => Math.max(...lines.map(lineWidth));

const splitLines = (entries: readonly NavLegendEntry[], room: number): LegendFit => {
  const splits = entries.slice(1).map((_, index) => [entries.slice(0, index + 1), entries.slice(index + 1)]);
  const lines = splits.reduce<LegendFit['lines']>(
    (best, next) => (widest(next) < widest(best) ? next : best),
    [entries],
  );
  const pairGap = Math.min(...lines.map((line) => lineGap(line, STACKED_GLYPH, room)));
  return { lines, pairGap, glyph: STACKED_GLYPH };
};

export { splitLines };
