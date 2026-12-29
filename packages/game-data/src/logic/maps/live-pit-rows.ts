/* @layer shared-game @kind logic */
import type { MapRows } from '../../data';

const FLOOR = /[ulbt]/g;
const PIT = 'o';

const livePitRows = (rows: MapRows, isPit: (x: number, y: number) => boolean): MapRows =>
  rows.map((row, y) => row.replace(FLOOR, (sign, x: number) => (isPit(x, y) ? PIT : sign)));

export { livePitRows };
