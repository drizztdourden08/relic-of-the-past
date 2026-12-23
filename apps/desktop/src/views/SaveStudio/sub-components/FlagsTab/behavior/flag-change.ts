/* @layer renderer-components @kind logic */
import { fieldChange, fieldWidth, fieldsAtOffset, readField } from '@rotp/game-core';
import type { ChangeRequest, SaveField } from '@rotp/game-core';
import type { FlagChangeParams } from '../FlagsTab.type';

const locked = (field: SaveField): boolean => (
  Array.from({ length: fieldWidth(field) }, (_, at) => field.offset + at).some((offset) => fieldsAtOffset(offset).some((held) => held.locked === true))
);

const flagChange = ({ block, field, value, labelKey, bit }: FlagChangeParams): ChangeRequest | null => {
  if (locked(field) || readField(block, field) === value) return null;
  const change = fieldChange(block, field, value, labelKey);
  return bit === undefined ? change : { ...change, labelArgs: { ...change.labelArgs, bit } };
};

export { flagChange };
