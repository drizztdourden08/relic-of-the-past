/* @layer renderer-components @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { ToggleGroup } from '@drizztdourden08/tessera/primitives';
import { fieldValueIs } from '@rotp/randomizer';
import type { FieldControlProps } from '../SettingBlock.type';

const TicksControl = ({ field, value, onChange }: FieldControlProps) => {
  const text = useText();
  if (field.kind !== 'ticks' || !fieldValueIs.list(value)) return null;
  return (
    <ToggleGroup
      size="sm"
      value={[...value]}
      options={field.of.map((choice) => ({ value: choice.value, label: text(choice.label) }))}
      onChange={(next) => onChange?.(field.of.map((choice) => choice.value).filter((each) => next.includes(each)))}
    />
  );
};

export { TicksControl };
