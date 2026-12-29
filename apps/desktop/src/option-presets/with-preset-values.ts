/* @layer renderer-lib @kind logic */
import { baselineValues, heldPresetValues } from '@rotp/randomizer';
import type { OptionValue } from '@rotp/randomizer';
import { presetScopeKeys } from './preset-scope-keys';
import type { OwnPreset } from './option-presets.type';

type Values = Readonly<Record<string, OptionValue>>;

/** The values with the preset in place: its own values, and the start value for the rest of what it covers. */
const withPresetValues = (current: Values, { scope, values }: Pick<OwnPreset, 'scope' | 'values'>): Values => {
  const keys = presetScopeKeys(scope);
  const start = Object.fromEntries(Object.entries(baselineValues).filter(([key]) => keys.has(key)));
  return { ...current, ...start, ...heldPresetValues(values, keys) };
};

export { withPresetValues };
