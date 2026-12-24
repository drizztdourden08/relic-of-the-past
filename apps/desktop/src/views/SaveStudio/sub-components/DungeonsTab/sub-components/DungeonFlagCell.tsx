/* @layer renderer-components @kind component */
import { Checkbox } from '@drizztdourden08/tessera/primitives';
import { useDungeonField } from '../behavior/useDungeonField';
import type { DungeonFlagCellProps } from '../DungeonsTab.type';
import { NoneText } from './NoneText';

const DungeonFlagCell = ({ label, ...edit }: DungeonFlagCellProps) => {
  const held = useDungeonField(edit);
  if (held === null) return <NoneText />;

  return <Checkbox checked={held.value !== 0} disabled={edit.readOnly} ariaLabel={label} onChange={(checked) => held.set(checked ? 1 : 0)} />;
};

export { DungeonFlagCell };
