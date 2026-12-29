/* @layer renderer-components @kind component */
import { Slider } from '@drizztdourden08/tessera/primitives';
import type { SliderRowProps } from './SliderRow.type';

const SliderRow = ({ label, value, min, max, step = 1, onChange }: SliderRowProps) => (
  <Slider size="sm" label={label} value={value} min={min} max={max} step={step} input showValue onChange={onChange} />
);

export { SliderRow };
