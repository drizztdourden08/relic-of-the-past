/* @layer renderer-components @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { Box, Disclosure } from '@drizztdourden08/tessera/primitives';
import type { TickGroupsProps } from '../SettingBlock.type';
import { TickChips } from './TickChips';

const TickGroups = ({ groups, choices, ticked, onChange }: TickGroupsProps) => {
  const text = useText();
  return (
    <Box className="setting-block__tick-groups">
      {groups.map(({ id, of, label }) => (
        <Disclosure key={id} size="sm" summary={text(label(ticked.filter((each) => of.includes(each)).length))}>
          <TickChips choices={choices.filter(({ value }) => of.includes(value))} ticked={ticked} onChange={onChange} />
        </Disclosure>
      ))}
    </Box>
  );
};

export { TickGroups };
