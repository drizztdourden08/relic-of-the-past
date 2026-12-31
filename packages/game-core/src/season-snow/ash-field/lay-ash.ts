/* @layer bridge-wasm @kind logic */
import { FIELD_CHANNELS, PILE, isOpenAt, touchField } from '../snow-field';
import { valueAt } from '../snow-land/value-at';
import { LAY } from './ash-field.constants';
import type { AshState, Speck } from './ash-field.type';

const layAsh = ({ land, field }: AshState, { x: midX, y: midY, radius, mass }: Speck): void => {
  const reach = Math.max(LAY.least, radius * LAY.spread), flat = reach * LAY.flat, cells: (readonly [cell: number, share: number])[] = [];
  const left = Math.max(0, Math.floor(midX - reach)), right = Math.min(land.width, Math.ceil(midX + reach) + 1), top = Math.max(0, Math.floor(midY - flat)), bottom = Math.min(land.height, Math.ceil(midY + flat) + 1);
  for (let y = top; y < bottom; y += 1) {
    for (let x = left; x < right; x += 1) {
      const share = 1 - Math.hypot((x + 0.5 - midX) / reach, (y + 0.5 - midY) / flat);
      if (share > 0 && isOpenAt(land, x, y)) cells.push([y * land.width + x, share]);
    }
  }
  const sum = cells.reduce((all, [, share]) => all + share, 0);
  for (const [cell, share] of cells) field.data[cell * FIELD_CHANNELS + PILE] = Math.min(LAY.most, valueAt(field.data, cell * FIELD_CHANNELS + PILE) + (mass * share) / sum);
  if (cells.length > 0) touchField(field, { left, top, right, bottom });
};

export { layAsh };
