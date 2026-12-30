/* @layer renderer-components @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { SegmentedControl, Select } from '@drizztdourden08/tessera/primitives';
import { fieldValueIs } from '@rotp/randomizer';
import { SEGMENT_LIMIT, SEGMENT_TEXT_LIMIT } from '../SettingBlock.constants';
import type { FieldControlProps } from '../SettingBlock.type';

const PickControl = ({ field, value, label, onChange }: FieldControlProps) => {
  const text = useText();
  if (field.kind !== 'pick' || !fieldValueIs.text(value)) return null;
  const options = field.of.map((choice) => ({ value: choice.value, label: text(choice.label) }));
  const isShort = options.reduce((sum, option) => sum + option.label.length, 0) <= SEGMENT_TEXT_LIMIT;
  if (isShort && options.length <= SEGMENT_LIMIT) {
    return <SegmentedControl size="sm" aria-label={label} value={value} options={options} onChange={(next) => onChange?.(next)} />;
  }
  return <Select size="sm" aria-label={label} value={value} options={options} onChange={(next) => onChange?.(next)} />;
};

export { PickControl };
