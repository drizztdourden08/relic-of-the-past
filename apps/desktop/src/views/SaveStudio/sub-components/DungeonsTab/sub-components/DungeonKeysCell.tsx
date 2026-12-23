/* @layer renderer-components @kind component */
import { NumberField } from '@drizztdourden08/tessera/composites';
import { Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { fieldById, readField } from '@rotp/game-core';
import { fieldName } from '../../../behavior/field-name';
import { setField } from '../../../behavior/set-field';
import { MAX_SMALL_KEYS } from '../DungeonsTab.constants';
import type { DungeonKeysCellProps } from '../DungeonsTab.type';

const DungeonKeysCell = ({ block, readOnly, change, fieldId, total }: DungeonKeysCellProps) => {
  const t = useT();
  const field = fieldId === null ? null : fieldById(fieldId);
  if (field === null) return <Text variant="caption" tone="muted">{t('save-studio-dungeons:cell.none')}</Text>;

  const update = (value: number): void => {
    const next = setField(block, field.id, Math.round(value));
    if (next !== null) change(next);
  };

  return (
    <NumberField
      value={readField(block, field)}
      min={0}
      max={MAX_SMALL_KEYS}
      suffix={t('save-studio-dungeons:cell.of', { total })}
      scrub={false}
      wheel={false}
      disabled={readOnly}
      aria-label={fieldName(field)}
      onChange={update}
    />
  );
};

export { DungeonKeysCell };
