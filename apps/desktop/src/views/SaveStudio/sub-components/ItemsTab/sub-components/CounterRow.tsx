/* @layer renderer-components @kind component */
import { NumberField } from '@drizztdourden08/tessera/composites';
import { fieldById, fieldValueFits, readField } from '@rotp/game-core';
import { fieldName } from '../../../behavior/field-name';
import { useFieldSet } from '../../../behavior/useFieldSet';
import { counterRange } from '../behavior/counter-range';
import { itemFieldChange } from '../behavior/item-field-change';
import type { CounterRowProps } from '../ItemsTab.type';

const CounterRow = (props: CounterRowProps) => {
  const { block, fieldId, readOnly, unit = 1, step = 1, suffix, label } = props;
  const set = useFieldSet(props, itemFieldChange);
  const field = fieldById(fieldId);
  if (field === null) return null;
  const stored = readField(block, field);
  const { min, max } = counterRange(field, props);

  return (
    <NumberField
      label={label ?? fieldName(field)}
      value={stored / unit}
      min={min}
      max={max}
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
