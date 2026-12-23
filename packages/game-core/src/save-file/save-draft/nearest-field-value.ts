/* @layer bridge-wasm @kind logic */
import type { SaveField } from '../save-fields/save-field.type';

const nearestFieldValue = ({ range, choices }: SaveField, value: number): number => {
  if (range) return Math.min(range.max, Math.max(range.min, value));
  return choices?.[0]?.value ?? 0;
};

export { nearestFieldValue };
