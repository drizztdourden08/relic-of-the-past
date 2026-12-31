/* @layer bridge-wasm @kind logic */
import { isOpenAt, touchField } from '../snow-field';
import type { FieldStep } from '../snow-field';
import { LOOSE } from './snow-drifts.constants';
import type { DriftState } from './snow-drifts.type';
import { addPile } from './add-pile';
import { massAt } from './mass-at';
import { pileAt } from './pile-at';

const liftedAt = (state: DriftState, cell: number, wind: number): number => {
  const pile = pileAt(state, cell), isStrong = state.dice() < (wind - LOOSE.strong) / (LOOSE.strongest - LOOSE.strong);
  if (pile < LOOSE.leastPile && !isStrong) return 0;
  return Math.min(Math.max(0, pile) * LOOSE.share + (isStrong ? LOOSE.surface : 0), massAt(state, cell) * LOOSE.mostShare);
};

const blowLoose = (state: DriftState, { view, windAt, isWet }: FieldStep): void => {
  if (isWet) return;
  const { dice, land, powder, field } = state;
  for (let look = 0; look < LOOSE.looks; look += 1) {
    const x = Math.floor(view.left + dice() * view.width), y = Math.floor(view.top + dice() * view.height);
    if (!isOpenAt(land, x, y)) continue;
    const air = windAt(x, y), wind = Math.hypot(air.x, air.y), cell = y * land.width + x;
    if (wind < LOOSE.wind || dice() > (wind - LOOSE.chanceFrom) * LOOSE.chance) continue;
    const mass = liftedAt(state, cell, wind);
    if (mass < LOOSE.least) continue;
    addPile(state, cell, -mass);
    touchField(field, { left: x, top: y, right: x + 1, bottom: y + 1 });
    powder.push({ x, y, z: LOOSE.start + dice() * LOOSE.startMore, across: air.x * LOOSE.along, down: air.y * LOOSE.along, up: LOOSE.up + dice() * LOOSE.upMore * wind, size: 1, life: LOOSE.life, mass });
  }
};

export { blowLoose };
