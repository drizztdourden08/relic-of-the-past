/* @layer renderer-components @kind logic */
import { fieldById } from '@rotp/game-core';
import type { FieldTarget } from '../ItemsTab.type';

const fieldTarget = (fieldId: string, value: number): FieldTarget[] => {
  const field = fieldById(fieldId);
  return field === null ? [] : [[field, value]];
};

export { fieldTarget };
