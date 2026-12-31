/* @layer bridge-wasm @kind logic */
import type { FieldState } from '../snow-field';
import { addPile } from './add-pile';
import { massAt } from './mass-at';

const takeSnow = (state: FieldState, cell: number, share: number): number => {
  const mass = massAt(state, cell) * Math.min(1, share);
  addPile(state, cell, -mass);
  return mass;
};

export { takeSnow };
