/* @layer bridge-wasm @kind logic */
import type { EntityLight } from '../../entity-light-types';
import { fieldOf } from './field-of';

const curveShare = ({ cast, curve }: EntityLight, memory: Uint8Array, slot: number): number => {
  if (!curve) return 1;
  const step = Math.floor(fieldOf(memory, cast, slot, curve.field) / curve.every);
  return curve.shares[Math.min(step, curve.shares.length - 1)] ?? 0;
};

export { curveShare };
