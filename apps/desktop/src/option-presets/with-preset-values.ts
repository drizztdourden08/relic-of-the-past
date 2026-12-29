/* @layer renderer-lib @kind logic */
import { baselineValues, heldPresetValues } from '@rotp/randomizer';
import { presetScopeKeys } from './preset-scope-keys';
import type { OwnPreset, PresetValues } from './option-presets.type';

const withPresetValues = (current: PresetValues, { scope, values }: Pick<OwnPreset, 'scope' | 'values'>): PresetValues => {
  const keys = presetScopeKeys(scope);
  const start = Object.fromEntries(Object.entries(baselineValues).filter(([key]) => keys.has(key)));
  return { ...current, ...start, ...heldPresetValues(values, keys) };
};

export { withPresetValues };
