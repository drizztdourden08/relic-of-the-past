/* @layer renderer-components @kind logic */
import { OUT_OF_RANGE, fieldById } from '@rotp/game-core';
import type { SaveWarning } from '@rotp/game-core';
import { WARNING_KEYS } from '../SaveStudio.constants';
import { dynamicText } from './dynamic-text';
import { fieldName } from './field-name';
import { hexOffset } from './hex-offset';

/** The line of a warning: the field, the value it holds and the values the game writes there. */
const warningText = ({ fieldId, offset, code, args }: SaveWarning): string => {
  const field = fieldId === null ? null : fieldById(fieldId);
  const name = field === null ? hexOffset(offset) : fieldName(field);
  const range = field?.range;
  if (code !== OUT_OF_RANGE) return dynamicText(WARNING_KEYS.other, { ...args, field: name, code });
  if (range === undefined) return dynamicText(WARNING_KEYS.choice, { ...args, field: name });
  return dynamicText(WARNING_KEYS.range, { ...args, field: name, min: range.min, max: range.max });
};

export { warningText };
