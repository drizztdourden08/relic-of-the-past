/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { fieldById, fieldChange, readField } from '@rotp/game-core';
import type { FieldChangeOf, FieldEditProps } from './studio-tab.type';

const useFieldSet = ({ block, readOnly, change }: FieldEditProps, changeOf: FieldChangeOf = fieldChange) => useCallback(
  (fieldId: string, value: number): void => {
    const field = fieldById(fieldId);
    if (readOnly || field === null || readField(block, field) === value) return;
    change(changeOf(block, field, value));
  },
  [block, readOnly, change, changeOf],
);

export { useFieldSet };
