/* @layer shared-features @kind logic */
import type { GbaControl, GbaValue } from '../gba.type';
import { gbaOffValue } from './gba-off-value';

const knownGbaValue = (control: GbaControl, stored: unknown): GbaValue => {
  if (control.kind === 'switch') return stored === true;
  if (control.kind === 'tiers') return Array.isArray(stored) ? control.of.filter((tier) => stored.includes(tier)) : [];
  return control.of.find((choice) => choice === stored) ?? gbaOffValue(control);
};

export { knownGbaValue };
