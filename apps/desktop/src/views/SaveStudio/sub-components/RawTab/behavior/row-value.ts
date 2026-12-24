/* @layer renderer-components @kind logic */
import { readField } from '@rotp/game-core';
import { valueName } from '../../../behavior/value-name';
import { BYTE_DIGITS } from '../RawTab.constants';
import type { RawRow } from '../RawTab.type';
import { hexValue } from './hex-value';

const rowValue = ({ field, offset, width }: RawRow, block: Uint8Array): string => {
  if (field === null) return hexValue(block[offset] ?? 0, BYTE_DIGITS);
  const value = readField(block, field);
  if (field.kind === 'flag') return valueName(field, value);
  return `${hexValue(value, width * BYTE_DIGITS)} ${valueName(field, value)}`;
};

export { rowValue };
