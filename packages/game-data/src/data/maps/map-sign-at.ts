/* @layer shared-game-data @kind logic */
import type { MapRows, MapSign } from './map-sign.type';

const mapSignAt = (rows: MapRows, x: number, y: number): MapSign => (rows[y]?.[x] ?? ' ') as MapSign;

export { mapSignAt };
