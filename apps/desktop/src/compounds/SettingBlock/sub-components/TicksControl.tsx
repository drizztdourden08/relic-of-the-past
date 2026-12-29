/* @layer renderer-components @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { ToggleGroup } from '@drizztdourden08/tessera/primitives';
import type { TicksField } from '@rotp/randomizer';
import type { FieldControlProps } from '../SettingBlock.type';

const TicksControl = ({ field, value, onChange }: FieldControlProps<TicksField, readonly string[]>) => {
  const text = useText();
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
