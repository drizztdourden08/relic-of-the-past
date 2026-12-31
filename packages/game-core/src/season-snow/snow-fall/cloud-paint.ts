/* @layer bridge-wasm @kind logic */
import { CLOUD } from '../ash-field/ash-field.constants';
import { cellHash } from '../ash-field/cell-hash';
import { HOLD } from '../snow-land';
import { valueAt } from '../snow-land/value-at';
import { LAYER, MASK_CHANNELS } from './snow-fall.constants';
import type { CloudCells, FallFrame, Shade } from './snow-fall.type';

const isHidden = ({ scene: { mask, feet, land }, left, top, width }: FallFrame, cell: number, layer: number, ground: number): boolean => {
  if (layer === LAYER.body) return (feet[valueAt(mask.data, cell * MASK_CHANNELS + 1) - 1] ?? 0) - top > ground - top + CLOUD.over;
  const x = (cell % width) + left, y = Math.floor(cell / width) + top;
  if (x < 0 || y < 0 || x >= land.width || y >= land.height) return false;
  const rise = valueAt(land.hold, (y * land.width + x) * HOLD.channels + HOLD.order);
  return rise > CLOUD.rise && y + rise > ground + CLOUD.front;
};

const levelOf = (thickness: number): number => CLOUD.steps.filter((from) => thickness >= from).length;

const shadowPaint = ({ shades }: CloudCells, cell: number, layer: number): readonly number[] | null =>
  (valueAt(shades, cell) > CLOUD.shadowFrom && layer !== LAYER.body ? [0, 0, CLOUD.shadowBlue, CLOUD.shadowShare] : null);

const litOf = ({ thick }: CloudCells, cell: number, width: number, seen: number): number => {
  const above = cell >= CLOUD.lookUp * width ? valueAt(thick, cell - CLOUD.lookUp * width) : 0;
  if (seen - above > CLOUD.litFrom) return CLOUD.lit;
  return above - seen > CLOUD.darkFrom ? CLOUD.dark : 1;
};

const cloudPaint = (frame: FallFrame, cells: CloudCells, cell: number, color: Shade): readonly number[] | null => {
  const { scene: { mask }, left, top, width } = frame, layer = valueAt(mask.data, cell * MASK_CHANNELS), own = valueAt(cells.thick, cell);
  if (layer === LAYER.hud || layer === LAYER.gap) return null;
  const seen = own > CLOUD.seen && isHidden(frame, cell, layer, valueAt(cells.rows, cell) / own) ? 0 : own;
  const level = levelOf(seen + (cellHash((cell % width) + left, Math.floor(cell / width) + top) - 0.5) * CLOUD.wander), lit = litOf(cells, cell, width, seen);
  return level === 0 ? shadowPaint(cells, cell, layer) : [...color.map((value) => value * lit), CLOUD.shares[level] ?? 0];
};

export { cloudPaint };
