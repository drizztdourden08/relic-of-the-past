/* @layer bridge-wasm @kind logic */
import type { SaveField } from '../save-fields/save-field.type';

const fieldValueFits = ({ kind, range, choices }: SaveField, value: number): boolean => {
  if (kind === 'flag') return true;
  if (range) return value >= range.min && value <= range.max;
  return kind !== 'choice' || !choices || choices.some((choice) => choice.value === value);
};

export { fieldValueFits };
