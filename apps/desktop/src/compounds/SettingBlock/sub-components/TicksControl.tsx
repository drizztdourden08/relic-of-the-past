/* @layer renderer-components @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { Box, ToggleGroup } from '@drizztdourden08/tessera/primitives';
import { fieldValueIs } from '@rotp/randomizer';
import type { FieldControlProps } from '../SettingBlock.type';
import { TickList } from './TickList';

const TicksControl = ({ field, value, onChange }: FieldControlProps) => {
  const text = useText();
  if (field.kind !== 'ticks' || !fieldValueIs.list(value)) return null;
  const inOrder = (next: readonly string[]) =>
    onChange?.(field.of.map((choice) => choice.value).filter((each) => next.includes(each)));
  if (field.of.some(({ help }) => help !== undefined)) {
    return <TickList choices={field.of} ticked={value} onChange={onChange === undefined ? undefined : inOrder} />;
  }
  return (
    <Box className="setting-block__ticks">
      <ToggleGroup
        size="sm"
        value={[...value]}
        options={field.of.map((choice) => ({ value: choice.value, label: text(choice.label) }))}
        onChange={inOrder}
      />
    </Box>
  );
};

export { TicksControl };
