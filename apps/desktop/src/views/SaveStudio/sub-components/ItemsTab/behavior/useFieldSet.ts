/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { fieldById, fieldChange, readField } from '@rotp/game-core';
import { RUPEES_ID } from '../ItemsTab.constants';
import type { EditProps } from '../ItemsTab.type';
import { rupeesChange } from './rupees-change';

/** Sets one field of the draft by id. A read only file and a value the field already holds change nothing. */
const useFieldSet = ({ block, readOnly, change }: EditProps) => useCallback((fieldId: string, value: number): void => {
  const field = fieldById(fieldId);
  if (readOnly || field === null || readField(block, field) === value) return;
  change(fieldId === RUPEES_ID ? rupeesChange(block, field, value) : fieldChange(block, field, value));
}, [block, readOnly, change]);

export { useFieldSet };
