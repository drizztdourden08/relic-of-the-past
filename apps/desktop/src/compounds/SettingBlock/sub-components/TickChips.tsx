/* @layer renderer-components @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { Box, ToggleGroup } from '@drizztdourden08/tessera/primitives';
import { TICK_ROW_LIMIT } from '../SettingBlock.constants';
import type { TickListProps } from '../SettingBlock.type';

const TickChips = ({ choices, ticked, onChange }: TickListProps) => {
  const text = useText();
  const options = choices.map(({ value, label }) => ({ value, label: text(label) }));
  const rows = options.length > TICK_ROW_LIMIT ? options.map((option) => [option]) : [options];
  return (
    <Box className="setting-block__ticks">
      {rows.map((row) => {
        const own = row.map(({ value }) => value);
        return (
          <ToggleGroup
            key={own.join('|')}
            size="sm"
            value={ticked.filter((each) => own.includes(each))}
            options={row}
            onChange={(next) => onChange?.([...ticked.filter((each) => !own.includes(each)), ...next])}
          />
        );
      })}
    </Box>
  );
};

export { TickChips };
