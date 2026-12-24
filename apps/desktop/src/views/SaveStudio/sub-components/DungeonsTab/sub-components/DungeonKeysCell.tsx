/* @layer renderer-components @kind component */
import { NumberField } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { fieldName } from '../../../behavior/field-name';
import { useDungeonField } from '../behavior/useDungeonField';
import { MAX_SMALL_KEYS } from '../DungeonsTab.constants';
import type { DungeonKeysCellProps } from '../DungeonsTab.type';
import { NoneText } from './NoneText';

const DungeonKeysCell = ({ total, ...edit }: DungeonKeysCellProps) => {
  const t = useT();
  const held = useDungeonField(edit);
  if (held === null) return <NoneText />;

  return (
    <NumberField
      className="save-studio__dungeons-keys"
      size="sm"
      value={held.value}
      min={0}
      max={MAX_SMALL_KEYS}
      suffix={t('save-studio-dungeons:cell.of', { total })}
      scrub={false}
      wheel={false}
      disabled={edit.readOnly}
      aria-label={fieldName(held.field)}
      onChange={(value) => held.set(Math.round(value))}
    />
  );
};

export { DungeonKeysCell };
