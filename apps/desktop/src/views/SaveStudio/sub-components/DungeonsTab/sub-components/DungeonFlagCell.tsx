/* @layer renderer-components @kind component */
import { Checkbox, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { fieldById, readField } from '@rotp/game-core';
import { setField } from '../../../behavior/set-field';
import type { DungeonFlagCellProps } from '../DungeonsTab.type';

/** One flag of a dungeon as a checkbox; a dungeon without the part shows none. */
const DungeonFlagCell = ({ block, readOnly, change, fieldId, label }: DungeonFlagCellProps) => {
  const t = useT();
  const field = fieldId === null ? null : fieldById(fieldId);
  if (field === null) return <Text variant="caption" tone="muted">{t('save-studio-dungeons:cell.none')}</Text>;

  const toggle = (checked: boolean): void => {
    const next = setField(block, field.id, checked ? 1 : 0);
    if (next !== null) change(next);
  };

  return <Checkbox checked={readField(block, field) !== 0} disabled={readOnly} ariaLabel={label} onChange={toggle} />;
};

export { DungeonFlagCell };
