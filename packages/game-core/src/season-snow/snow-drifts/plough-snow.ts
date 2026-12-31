/* @layer bridge-wasm @kind logic */
import { isOpenAt, touchField } from '../snow-field';
import { PLOUGH, SLANT } from './snow-drifts.constants';
import type { DriftState, Plough, PloughBlade } from './snow-drifts.type';
import { addPile } from './add-pile';
import { loosen } from './loosen';
import { pileAt } from './pile-at';
import { putSnow } from './put-snow';
import { takeSnow } from './take-snow';

const openBlade = (plough: Plough): PloughBlade | null => {
  const { across, down, wide, share, throws } = plough, speed = Math.hypot(across, down * SLANT), nose = wide * (PLOUGH.nose + throws * PLOUGH.noseThrow), tail = wide * PLOUGH.tail;
  if (speed < PLOUGH.slow) return null;
  return { plough, speed, nose, tail, aheadX: across / speed, aheadY: (down * SLANT) / speed, each: 1 - (1 - share) ** Math.min(1, speed / (nose * PLOUGH.noseShare + tail)) };
};

const sideOf = (state: DriftState, side: number): number => {
  if (Math.abs(side) >= PLOUGH.middle) return Math.sign(side);
  return state.dice() < PLOUGH.beside ? -1 : 1;
};

const throwAside = (state: DriftState, { plough: { x, y, throws }, speed, aheadX, aheadY }: PloughBlade, { along, side, reach }: { along: number; side: number; reach: number }, mass: number): boolean => {
  const { dice } = state, sign = sideOf(state, side), crumb = dice() < PLOUGH.crumb ? PLOUGH.crumbLeast + dice() * PLOUGH.crumbMore : 0;
  const out = reach + PLOUGH.beside + dice() * dice() * (PLOUGH.spread + throws) + crumb, on = along + speed * (PLOUGH.ahead + dice() * PLOUGH.aheadMore);
  return putSnow(state, { x: x + aheadX * on - aheadY * sign * out, y: y + (aheadY * on + aheadX * sign * out) / SLANT, mass }, { x, y });
};

const ploughCell = (state: DriftState, blade: PloughBlade, x: number, y: number): void => {
  const { plough, aheadX, aheadY, nose, tail, each } = blade, across = x + 0.5 - plough.x, down = (y + 0.5 - plough.y) * SLANT, along = across * aheadX + down * aheadY, side = across * -aheadY + down * aheadX;
  if (along < -tail || along > nose) return;
  const reach = along <= 0 ? plough.wide : plough.wide * (1 - along / nose) ** PLOUGH.sharp, cell = y * state.land.width + x;
  if (Math.abs(side) > reach) return;
  const share = Math.min(1, each * (1 + Math.min(PLOUGH.mostHigh, Math.max(0, pileAt(state, cell)) * PLOUGH.high))), mass = takeSnow(state, cell, share);
  loosen(state, cell, share);
  if (mass < PLOUGH.least || !throwAside(state, blade, { along, side, reach }, mass)) addPile(state, cell, mass);
};

const ploughSnow = (state: DriftState, plough: Plough): void => {
  const blade = openBlade(plough);
  if (!blade) return;
  const wide = Math.ceil(Math.max(blade.nose, plough.wide) + PLOUGH.rim), high = Math.ceil(wide / SLANT) + 1, col = Math.floor(plough.x), row = Math.floor(plough.y);
  for (let y = row - high; y <= row + high; y += 1) for (let x = col - wide; x <= col + wide; x += 1) if (isOpenAt(state.land, x, y)) ploughCell(state, blade, x, y);
  touchField(state.field, { left: col - wide - PLOUGH.touch, top: row - high - PLOUGH.touch, right: col + wide + PLOUGH.touch + 1, bottom: row + high + PLOUGH.touch + 1 });
};

export { ploughSnow };
