/* @layer shared-features @kind logic */
import type { GbaControl, GbaPreset, GbaValue } from '../gba.type';
import { gbaOffValue } from '../values/gba-off-value';

const cartridgeValue = (control: GbaControl): GbaValue => (control.kind === 'switch' ? true : control.cartridge);

const fullValue = (control: GbaControl): GbaValue => {
  if (control.kind === 'switch') return true;
  return control.kind === 'tiers' ? control.of : control.of.at(-1) ?? control.of[0];
};

const gbaPresetValue = (control: GbaControl, preset: GbaPreset): GbaValue => {
  if (preset === 'original') return gbaOffValue(control);
  return preset === 'cartridge' ? cartridgeValue(control) : fullValue(control);
};

export { gbaPresetValue };
