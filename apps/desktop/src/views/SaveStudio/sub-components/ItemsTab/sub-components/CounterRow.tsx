/* @layer renderer-components @kind component */
import { NumberField } from '@drizztdourden08/tessera/composites';
import { fieldById, fieldValueFits, readField } from '@rotp/game-core';
import { fieldName } from '../../../behavior/field-name';
import { useFieldSet } from '../../../behavior/useFieldSet';
import { itemFieldChange } from '../behavior/item-field-change';
import { BYTE_MAX } from '../ItemsTab.constants';
import type { CounterRowProps } from '../ItemsTab.type';

/** One counter of the draft as a number field. unit turns the stored number into the one shown: eight per heart. */
const CounterRow = (props: CounterRowProps) => {
  const { block, fieldId, readOnly, unit = 1, step = 1, min, max, suffix, label } = props;
  const set = useFieldSet(props, itemFieldChange);
  const field = fieldById(fieldId);
  if (field === null) return null;
  const stored = readField(block, field);

  return (
    <NumberField
      label={label ?? fieldName(field)}
      value={stored / unit}
      min={min ?? (field.range?.min ?? 0) / unit}
      max={max ?? (field.range?.max ?? BYTE_MAX) / unit}
      step={step}
      suffix={suffix}
      scrub={false}
      wheel={false}
      disabled={readOnly}
      invalid={!fieldValueFits(field, stored)}
      onChange={(next) => set(fieldId, Math.round(next * unit))}
    />
  );
};

export { CounterRow };
