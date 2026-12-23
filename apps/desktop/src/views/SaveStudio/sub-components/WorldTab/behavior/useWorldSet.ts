/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { fieldById, fieldChange, readField } from '@rotp/game-core';
import type { WorldEditProps } from '../WorldTab.type';

/** Sets one field of the draft by id. A read only file and a value the field already holds change nothing. */
const useWorldSet = ({ block, readOnly, change }: WorldEditProps) => useCallback((fieldId: string, value: number): void => {
  const field = fieldById(fieldId);
  if (readOnly || field === null || readField(block, field) === value) return;
  change(fieldChange(block, field, value));
}, [block, readOnly, change]);

export { useWorldSet };
