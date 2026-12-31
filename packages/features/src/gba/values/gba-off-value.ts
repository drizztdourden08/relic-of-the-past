/* @layer shared-features @kind logic */
import type { GbaControl, GbaValue } from '../gba.type';

const gbaOffValue = (control: GbaControl): GbaValue => {
  if (control.kind === 'choice') return control.of[0];
  return control.kind === 'tiers' ? [] : false;
};

export { gbaOffValue };
