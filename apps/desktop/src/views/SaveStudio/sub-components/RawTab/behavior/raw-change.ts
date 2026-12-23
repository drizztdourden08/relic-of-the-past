/* @layer renderer-components @kind logic */
import { fieldChange, fieldWidth, fieldsAtOffset } from '@rotp/game-core';
import type { NewChange, SaveField } from '@rotp/game-core';
import { hexOffset } from '../../../behavior/hex-offset';
import { BYTE_CHANGE_KEY, BYTE_DIGITS, BYTE_MAX } from '../RawTab.constants';
import { hexValue } from './hex-value';
import { lockedAt } from './locked-at';

const wholeByte = (field: SaveField): boolean => field.kind !== 'flag' && field.mask === undefined && fieldWidth(field) === 1;

/**
 * The change that sets one byte. A byte one whole field names is set through that field, so the log names it; any other
 * byte is written as is. A locked byte, a value that is no byte and the value already held give no change.
 */
const rawChange = (block: Uint8Array, offset: number, value: number): NewChange | null => {
  const before = block[offset];
  if (before === undefined || before === value || value < 0 || value > BYTE_MAX || lockedAt(offset)) return null;
  const fields = fieldsAtOffset(offset);
  const [only] = fields;
  if (only !== undefined && fields.length === 1 && wholeByte(only)) return fieldChange(block, only, value);
  return {
    cause: 'edit',
    labelKey: BYTE_CHANGE_KEY,
    labelArgs: { offset: hexOffset(offset), from: hexValue(before, BYTE_DIGITS), to: hexValue(value, BYTE_DIGITS) },
    writes: [{ offset, after: value }],
  };
};

export { rawChange };
