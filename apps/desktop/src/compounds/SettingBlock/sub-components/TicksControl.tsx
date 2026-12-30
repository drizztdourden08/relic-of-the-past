/* @layer renderer-components @kind component */
import { fieldValueIs } from '@rotp/randomizer';
import type { FieldControlProps } from '../SettingBlock.type';
import { TickChips } from './TickChips';
import { TickGroups } from './TickGroups';
import { TickList } from './TickList';

const TicksControl = ({ field, value, onChange }: FieldControlProps) => {
  if (field.kind !== 'ticks' || !fieldValueIs.list(value)) return null;
  const { of: choices, groups } = field;
  const change = onChange === undefined ? undefined : (ticked: readonly string[]) =>
    onChange(choices.map((choice) => choice.value).filter((each) => ticked.includes(each)));
  if (groups !== undefined) return <TickGroups groups={groups} choices={choices} ticked={value} onChange={change} />;
  const Ticks = choices.some(({ help }) => help !== undefined) ? TickList : TickChips;
  return <Ticks choices={choices} ticked={value} onChange={change} />;
};

export { TicksControl };
