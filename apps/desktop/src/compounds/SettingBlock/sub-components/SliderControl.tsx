/* @layer renderer-components @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { Slider } from '@drizztdourden08/tessera/primitives';
import { fieldValueIs } from '@rotp/randomizer';
import { sliderFactsOf } from '../behavior/slider-facts-of';
import type { FieldControlProps } from '../SettingBlock.type';

const SliderControl = ({ field, value, label, onChange }: FieldControlProps) => {
  const text = useText();
  if (field.kind === 'range' && fieldValueIs.range(value)) {
    return <Slider range aria-label={label} value={value} {...sliderFactsOf(field, text)} onChange={(next) => onChange?.(next)} />;
  }
  if (field.kind === 'number' && fieldValueIs.count(value)) {
    return <Slider aria-label={label} value={value} {...sliderFactsOf(field, text)} onChange={(next) => onChange?.(next)} />;
  }
  return null;
};

export { SliderControl };
