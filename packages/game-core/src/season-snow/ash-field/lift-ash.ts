/* @layer bridge-wasm @kind logic */
import { FIELD_CHANNELS, FULL_TURN, PILE, isInArc, isOpenAt, touchField } from '../snow-field';
import type { Swing } from '../snow-field';
import { HOLD } from '../snow-land';
import { valueAt } from '../snow-land/value-at';
import { LIFT, WHOLE } from './ash-field.constants';
import type { AshState, Patch } from './ash-field.type';
import { cellHash } from './cell-hash';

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
  touchField(field, { left, top, right, bottom });
  return sum;
};

export { liftAsh };
