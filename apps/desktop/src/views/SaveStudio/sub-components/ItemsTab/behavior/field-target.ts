/* @layer renderer-components @kind logic */
import { fieldById } from '@rotp/game-core';
import type { FieldTarget } from '../ItemsTab.type';

/** A field and the value a bulk action gives it, as a list so a missing field adds nothing. */
const fieldTarget = (fieldId: string, value: number): FieldTarget[] => {
  const field = fieldById(fieldId);
  return field === null ? [] : [[field, value]];
};

export { fieldTarget };
