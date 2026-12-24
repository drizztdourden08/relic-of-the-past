/* @layer renderer-components @kind hook */
import { fieldById, readField } from '@rotp/game-core';
import { useFieldSet } from '../../../behavior/useFieldSet';
import type { DungeonFieldProps } from '../DungeonsTab.type';

const useDungeonField = (props: DungeonFieldProps) => {
  const { block, fieldId } = props;
  const write = useFieldSet(props);
  const field = fieldId === null ? null : fieldById(fieldId);
  if (field === null) return null;
  return { field, value: readField(block, field), set: (value: number): void => write(field.id, value) };
};

export { useDungeonField };
