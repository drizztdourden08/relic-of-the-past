/* @layer renderer-components @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { Slider } from '@drizztdourden08/tessera/primitives';
import type { NumberField } from '@rotp/randomizer';
import { numberText } from '../behavior/readout-of-field';
import type { FieldControlProps } from '../SettingBlock.type';

const NumberControl = ({ field, value, label, onChange }: FieldControlProps<NumberField, number>) => {
  const text = useText();
  return (
    <Slider
      aria-label={label}
      value={value}
      min={field.min}
      max={field.max}
      step={field.step ?? 1}
      formatValue={(shown) => numberText(field, shown, text)}
      onChange={(next) => onChange?.(next)}
    />
  );
};

export { NumberControl };
