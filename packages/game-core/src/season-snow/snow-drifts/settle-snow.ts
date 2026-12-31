/* @layer bridge-wasm @kind logic */
import { isOpenAt } from '../snow-field';
import { SETTLE, SLANT } from './snow-drifts.constants';
import type { DriftState } from './snow-drifts.type';
import { addPile } from './add-pile';
import { loosen } from './loosen';
import { massAt } from './mass-at';
import { pileAt } from './pile-at';

const flow = (state: DriftState, first: number, second: number, steep: number): void => {
  const one = massAt(state, first), two = massAt(state, second), [high, low] = one > two ? [first, second] : [second, first], step = Math.abs(one - two), pile = pileAt(state, high);
  const loose = Math.max(0, pile) + (pileAt(state, low) < SETTLE.cleared ? SETTLE.freshLoose : 0);
  if (loose < SETTLE.least) return;
  if (pile > SETTLE.blendFrom && pileAt(state, low) > SETTLE.blendTo) {
    addPile(state, high, -step * SETTLE.blend);
    addPile(state, low, step * SETTLE.blend);
  }
  const stands = pile > SETTLE.moved ? steep : steep * SETTLE.freshSteep;
  if (step <= stands) return;
  const moved = Math.min((step - stands) * SETTLE.flow, loose);
  addPile(state, high, -moved);
  addPile(state, low, moved);
  if (moved > SETTLE.moved) loosen(state, low, Math.min(SETTLE.mostFill, moved * SETTLE.fill));
};

const settleCell = (state: DriftState, x: number, y: number): void => {
  const { land } = state, cell = y * land.width + x, hasRight = isOpenAt(land, x + 1, y);
  if (!isOpenAt(land, x, y)) return;
  if (hasRight) flow(state, cell, cell + 1, SETTLE.steep);
  if (isOpenAt(land, x, y + 1)) flow(state, cell, cell + land.width, SETTLE.steep * SLANT);
  if (!hasRight || pileAt(state, cell) <= SETTLE.highest) return;
  addPile(state, cell, -SETTLE.spill);
  addPile(state, cell + 1, SETTLE.spill);
};

const settleSnow = (state: DriftState, { x, y, reach, flat }: { x: number; y: number; reach: number; flat: number }): void => {
  const { width, height } = state.land, left = Math.max(0, Math.floor(x - reach)), right = Math.min(width - 1, Math.ceil(x + reach)), top = Math.max(0, Math.floor(y - reach * flat)), bottom = Math.min(height - 1, Math.ceil(y + reach * flat));
  for (let round = 0; round < SETTLE.rounds; round += 1) for (let row = top; row < bottom; row += 1) for (let col = left; col < right; col += 1) settleCell(state, col, row);
};

export { settleSnow };
