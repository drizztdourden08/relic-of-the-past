/* @layer shared-game @kind logic */
import type { MapRows } from '../../data';
import { FLOOR_SIGNS, PIT_SIGN } from './map-view.constants';

const livePitRows = (rows: MapRows, isPit: (x: number, y: number) => boolean): MapRows =>
  rows.map((row, y) => row.replace(FLOOR_SIGNS, (sign, x: number) => (isPit(x, y) ? PIT_SIGN : sign)));

export { livePitRows };
