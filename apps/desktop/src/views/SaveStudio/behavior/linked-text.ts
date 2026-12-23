/* @layer renderer-components @kind logic */
import { fieldAtOffset } from '@rotp/game-core';
import type { ByteWrite } from '@rotp/game-core';
import { LINKED_KEY } from '../SaveStudio.constants';
import { dynamicText } from './dynamic-text';
import { fieldName } from './field-name';
import { hexOffset } from './hex-offset';

/** The line of a write that followed a change: the byte's field, or its offset, and both values. */
const linkedText = ({ offset, before, after }: ByteWrite): string => {
  const field = fieldAtOffset(offset);
  return dynamicText(LINKED_KEY, { field: field === null ? hexOffset(offset) : fieldName(field), from: before, to: after });
};

export { linkedText };
