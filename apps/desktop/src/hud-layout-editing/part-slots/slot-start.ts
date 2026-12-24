/* @layer renderer-components @kind logic */
import { INPUT_NAME_STEM, fitsKind, freeName, inputNameFrom } from '../part-edits';
import { isInputValue } from '../part-inputs';
import type { SlotStart, SlotStartInput } from './part-slots.type';

const slotStart = ({ kinds, label, taken, value }: SlotStartInput): SlotStart | null => {
  const kind = kinds.find((one) => fitsKind(one, value));
  if (!kind || !isInputValue(value) || value === null) return null;
  const stem = inputNameFrom(`${label.charAt(0).toLowerCase()}${label.slice(1)}`) || INPUT_NAME_STEM;
  return { input: { name: freeName(stem, taken, ''), kind }, value };
};

export { slotStart };
