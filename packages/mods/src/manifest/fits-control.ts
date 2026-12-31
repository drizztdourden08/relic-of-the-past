/* @layer packages @kind logic */
import type { ModSetting } from './mod-manifest.type';

const fitsControl = ({ control }: Pick<ModSetting, 'control'>, value: unknown): boolean => {
  if (control.kind === 'switch') return typeof value === 'boolean';
  if (control.kind === 'range') return typeof value === 'number' && value >= control.min && value <= control.max;
  return control.options.some((option) => option.value === value);
};

export { fitsControl };
