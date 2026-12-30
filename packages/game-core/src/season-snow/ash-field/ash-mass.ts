/* @layer bridge-wasm @kind logic */
import { FIELD_CHANNELS, FULL_TURN, isInArc, isOpenAt, PILE, touchField } from '../snow-field';
import type { Swing } from '../snow-field';
import { HOLD } from '../snow-land';
import { valueAt } from '../snow-land/value-at';
import { LAY, LIFT } from './ash-field.constants';
import type { AshState, Patch, Speck } from './ash-field.type';
import { cellHash } from './cell-hash';

const WHOLE: Swing = { angle: 0, arc: FULL_TURN };

const restingAt = ({ land, field, amount }: AshState, cell: number): number =>
  valueAt(land.hold, cell * HOLD.channels) * amount * (1 - valueAt(field.data, cell * FIELD_CHANNELS)) + valueAt(field.data, cell * FIELD_CHANNELS + PILE);

const takeAsh = (state: AshState, cell: number, share: number): number => {
  const { data } = state.field, at = cell * FIELD_CHANNELS, before = restingAt(state, cell), gone = valueAt(data, at);
  data[at] = Math.min(1, gone + (1 - gone) * share);
  data[at + PILE] = valueAt(data, at + PILE) * Math.max(0, 1 - share);
  return before - restingAt(state, cell);
};

const liftAsh = (state: AshState, { x: midX, y: midY, halfWidth, halfDepth, share }: Patch, swing: Swing = WHOLE): number => {
  const { land, field } = state, isWhole = swing.arc >= FULL_TURN;
  const left = Math.max(0, Math.floor(midX - halfWidth)), right = Math.min(land.width, Math.ceil(midX + halfWidth) + 1), top = Math.max(0, Math.floor(midY - halfDepth)), bottom = Math.min(land.height, Math.ceil(midY + halfDepth) + 1);
  let sum = 0;
  for (let y = top; y < bottom; y += 1) {
    for (let x = left; x < right; x += 1) {
      const across = (x + 0.5 - midX) / halfWidth, down = (y + 0.5 - midY) / halfDepth, far = Math.hypot(across, down);
      if (!isOpenAt(land, x, y) || far > 1 || !isInArc(across, down, swing) || (!isWhole && far < LIFT.hollow)) continue;
      sum += takeAsh(state, y * land.width + x, share * Math.min(1, (1 - far) * LIFT.soft) * (LIFT.least + LIFT.wander * cellHash(x, y)));
    }
  }
  touchField(field, left, top, right, bottom);
  return sum;
};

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
  if (cells.length > 0) touchField(field, left, top, right, bottom);
};

export { layAsh, liftAsh };
