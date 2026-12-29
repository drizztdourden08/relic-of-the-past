/* @layer shared-game @kind logic */
import { baselineValues, optionByKey } from '../options';
import type { OptionDef, OptionValue, OptionValues } from '../options.type';

const fits = (option: OptionDef, value: unknown): value is OptionValue => {
  if (option.kind === 'toggle') return typeof value === 'boolean';
  if (option.kind === 'choice') return option.choices?.some((choice) => choice.value === value) ?? false;
  if (option.kind === 'text') return typeof value === 'string';
  const { min, max } = option.range ?? { min: -Infinity, max: Infinity };
  return typeof value === 'number' && value >= min && value <= max;
};

/** What a preset still says today: options that exist, with a value they take, and that differs from the start value. */
const heldPresetValues = (values: Readonly<Record<string, unknown>>, keys: ReadonlySet<string>): OptionValues =>
  Object.fromEntries(Object.entries(values).flatMap(([key, value]) => {
    const option = keys.has(key) ? optionByKey.get(key) : undefined;
    return option !== undefined && fits(option, value) && value !== baselineValues[key] ? [[key, value] as const] : [];
  }));

export { heldPresetValues };
