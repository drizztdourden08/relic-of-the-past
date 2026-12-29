/* @layer renderer-components @kind logic */
import type { NumberField, RangeField } from '@rotp/randomizer';
import type { ReadText } from './readout-of-field.type';

const numberText = (field: NumberField | RangeField, value: number, text: ReadText): string =>
  (field.valueText === undefined ? String(value) : text(field.valueText(value)));

export { numberText };
