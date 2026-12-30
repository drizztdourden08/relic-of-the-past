/* @layer bridge-wasm @kind logic */
import { HOLD } from '../snow-land';
import { FIELD_CHANNELS, isOpenAt, PILE } from '../snow-field';
import type { FieldState } from '../snow-field';
import { valueAt } from '../snow-land/value-at';
import { PUT } from './snow-drifts.constants';

const pileAt = ({ field }: FieldState, cell: number): number => valueAt(field.data, cell * FIELD_CHANNELS + PILE);

const addPile = ({ field }: FieldState, cell: number, mass: number): void => { field.data[cell * FIELD_CHANNELS + PILE] = valueAt(field.data, cell * FIELD_CHANNELS + PILE) + mass; };

const freshAt = ({ land, amount }: FieldState, cell: number): number => valueAt(land.hold, cell * HOLD.channels) * amount;

const massAt = (state: FieldState, cell: number): number => Math.max(0, freshAt(state, cell) + pileAt(state, cell));

const packedAt = ({ field }: FieldState, cell: number): number => valueAt(field.data, cell * FIELD_CHANNELS);

const loosen = ({ field }: FieldState, cell: number, share: number): void => { field.data[cell * FIELD_CHANNELS] = valueAt(field.data, cell * FIELD_CHANNELS) * Math.max(0, 1 - share); };

const takeSnow = (state: FieldState, cell: number, share: number): number => {
  const mass = massAt(state, cell) * Math.min(1, share);
  addPile(state, cell, -mass);
  return mass;
};

const freePlace = ({ land }: FieldState, x: number, y: number, from: { x: number; y: number }): readonly [x: number, y: number] | null => {
  let across = x, down = y;
  for (let tries = 0; tries < PUT.tries; tries += 1) {
    if (isOpenAt(land, Math.floor(across), Math.floor(down))) return [across, down];
    const toX = from.x - across, toY = from.y - down, far = Math.hypot(toX, toY) || 1;
    across += toX / far;
    down += toY / far;
  }
  return null;
};

const putSnow = (state: FieldState, { x, y, mass }: { x: number; y: number; mass: number }, from: { x: number; y: number }): boolean => {
  const place = freePlace(state, x, y, from);
  if (!place) return false;
  const [across, down] = place, col = Math.floor(across - PUT.half), row = Math.floor(down - PUT.half), right = across - PUT.half - col, low = down - PUT.half - row;
  const parts = [[0, 0, (1 - right) * (1 - low)], [1, 0, right * (1 - low)], [0, 1, (1 - right) * low], [1, 1, right * low]] as const;
  const open = parts.filter(([i, j]) => isOpenAt(state.land, col + i, row + j)), lost = 1 - open.reduce((sum, [, , share]) => sum + share, 0);
  for (const [i, j, share] of open) {
    const cell = (row + j) * state.land.width + col + i, added = mass * (share + lost / open.length);
    addPile(state, cell, added);
    loosen(state, cell, added * PUT.fills);
  }
  return open.length > 0;
};

export { addPile, freshAt, loosen, massAt, packedAt, pileAt, putSnow, takeSnow };
