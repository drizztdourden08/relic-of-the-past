/* @layer shared-game @kind logic */
import type { MapHidden, MapRows } from '../../data';
import { isRevealed } from './is-revealed';
import type { MapSave } from './map-save.type';

const withRun = (row: string, from: number, to: number, sign: string): string => {
  const padded = row.padEnd(to + 1);
  return padded.slice(0, from) + sign.repeat(to - from + 1) + padded.slice(to + 1);
};

const revealedRows = (rows: MapRows, hidden: readonly MapHidden[] | undefined, save: MapSave): MapRows => {
  const shown = (hidden ?? []).filter((entry) => entry.runs && entry.sign && isRevealed(entry.shows, save));
  if (shown.length === 0) return rows;
  const out = [...rows];
  for (const { runs = [], sign = ' ' } of shown) {
    for (const [y, from, to] of runs) out[y] = withRun(out[y] ?? '', from, to, sign);
  }
  return out;
};

export { revealedRows };
