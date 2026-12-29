/* @layer renderer-components @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { Box, ToggleGroup } from '@drizztdourden08/tessera/primitives';
import { fieldValueIs } from '@rotp/randomizer';
import { TICK_ROW_LIMIT } from '../SettingBlock.constants';
import type { FieldControlProps } from '../SettingBlock.type';
import { TickList } from './TickList';

const TicksControl = ({ field, value, onChange }: FieldControlProps) => {
  const text = useText();
  if (field.kind !== 'ticks' || !fieldValueIs.list(value)) return null;
  const inOrder = (ticked: readonly string[]): string[] => field.of.map((choice) => choice.value).filter((each) => ticked.includes(each));
  if (field.of.some(({ help }) => help !== undefined)) {
    return <TickList choices={field.of} ticked={value} onChange={onChange === undefined ? undefined : (next) => onChange(inOrder(next))} />;
  }
  const options = field.of.map((choice) => ({ value: choice.value, label: text(choice.label) }));
  const rows = options.length > TICK_ROW_LIMIT ? options.map((option) => [option]) : [options];
  return (
    <Box className="setting-block__ticks">
      {rows.map((row) => {
        const own = row.map((option) => option.value);
        return (
          <ToggleGroup
            key={own.join('|')}
            size="sm"
            value={value.filter((each) => own.includes(each))}
            options={row}
            onChange={(next) => onChange?.(inOrder([...value.filter((each) => !own.includes(each)), ...next]))}
          />
        );
      })}
    </Box>
  );
};

export { TicksControl };
