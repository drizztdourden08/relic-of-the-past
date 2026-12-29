/* @layer renderer-components @kind logic */
import type { NumberField, RangeField } from '@rotp/randomizer';
import { numberText } from './number-text';
import type { ReadText } from './readout-of-field.type';

const sliderFactsOf = (field: NumberField | RangeField, text: ReadText) => ({
  min: field.min,
  max: field.max,
  step: field.step ?? 1,
  formatValue: (shown: number): string => numberText(field, shown, text),
});

export { sliderFactsOf };
