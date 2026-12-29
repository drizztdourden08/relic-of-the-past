/* @layer renderer-components @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { Box, Slider, Text } from '@drizztdourden08/tessera/primitives';
import { fieldValueIs } from '@rotp/randomizer';
import { readoutOfField } from '../behavior/readout-of-field';
import { sliderFactsOf } from '../behavior/slider-facts-of';
import type { FieldControlProps } from '../SettingBlock.type';

const SliderControl = ({ field, value, label, onChange }: FieldControlProps) => {
  const text = useText();
  if (field.kind === 'range' && fieldValueIs.range(value)) {
    return (
      <Box className="setting-block__range">
        <Slider range showValue={false} aria-label={label} value={value} {...sliderFactsOf(field, text)} onChange={(next) => onChange?.(next)} />
        <Text className="setting-block__range-value">{readoutOfField(field, value, text)}</Text>
      </Box>
    );
  }
  if (field.kind === 'number' && fieldValueIs.count(value)) {
    return <Slider aria-label={label} value={value} {...sliderFactsOf(field, text)} onChange={(next) => onChange?.(next)} />;
  }
  return null;
};

export { SliderControl };
