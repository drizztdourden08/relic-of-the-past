/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { NumberInput, Select, Toggle } from '@drizztdourden08/tessera/primitives';
import { choicesOf } from '../behavior/choices-of';
import type { OptionControlProps } from '../StreamViews.type';

const OptionControl = ({ option, label, value, layouts, pads, onChange }: OptionControlProps) => {
  const t = useT();
  const choices = choicesOf(option, value, { t, layouts, pads });

  if (choices !== null) {
    const asNumber = option.kind === 'number';
    return <Select aria-label={label} value={String(value)} options={choices} onChange={(next) => onChange(asNumber ? Number(next) : next)} />;
  }
  if (option.kind === 'number') return <NumberInput aria-label={label} value={Number(value)} min={option.min} max={option.max} onChange={onChange} />;
  return <Toggle aria-label={label} checked={value === true} onChange={onChange} />;
};

export { OptionControl };
