/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { fieldById, fieldChange, readField } from '@rotp/game-core';
import type { FieldChangeOf, FieldEditProps } from './studio-tab.type';

/**
 * Sets one field of the draft by id. A read only file and a value the field already holds change nothing.
 * changeOf builds the change; a tab passes its own when one of its fields writes more than itself.
 */
const useFieldSet = ({ block, readOnly, change }: FieldEditProps, changeOf: FieldChangeOf = fieldChange) => useCallback(
  (fieldId: string, value: number): void => {
    const field = fieldById(fieldId);
    if (readOnly || field === null || readField(block, field) === value) return;
    change(changeOf(block, field, value));
  },
  [block, readOnly, change, changeOf],
);

export { useFieldSet };
