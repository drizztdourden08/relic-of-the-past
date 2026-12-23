/* @layer renderer-components @kind logic */
import { fieldChange, fieldWidth, fieldsAtOffset } from '@rotp/game-core';
import type { ChangeRequest, SaveField } from '@rotp/game-core';
import { hexOffset } from '../../../behavior/hex-offset';
import { BYTE_CHANGE_KEY, BYTE_DIGITS, BYTE_MAX } from '../RawTab.constants';
import { hexValue } from './hex-value';
import { lockedAt } from './locked-at';

const wholeByte = (field: SaveField): boolean => field.kind !== 'flag' && field.mask === undefined && fieldWidth(field) === 1;

const rawChange = (block: Uint8Array, offset: number, value: number): ChangeRequest | null => {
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
