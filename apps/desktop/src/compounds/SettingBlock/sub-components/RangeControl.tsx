/* @layer renderer-components @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { Slider } from '@drizztdourden08/tessera/primitives';
import type { RangeField, SettingRange } from '@rotp/randomizer';
import { numberText } from '../behavior/readout-of-field';
import type { FieldControlProps } from '../SettingBlock.type';

const RangeControl = ({ field, value, label, onChange }: FieldControlProps<RangeField, SettingRange>) => {
  const text = useText();
  return (
    <Slider
      range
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

export { RangeControl };
