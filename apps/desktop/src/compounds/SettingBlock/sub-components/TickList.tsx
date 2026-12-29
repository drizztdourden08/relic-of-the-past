/* @layer renderer-components @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { Box, Checkbox } from '@drizztdourden08/tessera/primitives';
import type { TickListProps } from '../SettingBlock.type';

const TickList = ({ choices, ticked, onChange }: TickListProps) => {
  const text = useText();
  return (
    <Box className="setting-block__tick-list">
      {choices.map(({ value, label, help }) => (
        <Checkbox
          key={value}
          size="sm"
          checked={ticked.includes(value)}
          label={text(label)}
          help={help === undefined ? undefined : text(help)}
          disabled={onChange === undefined}
          onChange={(on) => onChange?.(on ? [...ticked, value] : ticked.filter((each) => each !== value))}
        />
      ))}
    </Box>
  );
};

export { TickList };
