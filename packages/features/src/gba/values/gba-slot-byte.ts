/* @layer shared-features @kind logic */
import type { GbaControl, GbaValue } from '../gba.type';
import { knownGbaValue } from './known-gba-value';

const gbaSlotByte = (control: GbaControl, value: GbaValue | undefined): number => {
  const known = knownGbaValue(control, value);
  if (control.kind === 'choice') return control.of.indexOf(String(known));
  if (control.kind === 'switch') return known === true ? 1 : 0;
  return control.of.reduce((bits, tier, index) => (Array.isArray(known) && known.includes(tier) ? bits | (1 << index) : bits), 0);
};

export { gbaSlotByte };
