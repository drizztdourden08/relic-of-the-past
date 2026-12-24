/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import type { ChangeRequest } from '@rotp/game-core';
import type { FieldEditProps } from './studio-tab.type';

const useApplyChange = ({ change }: Pick<FieldEditProps, 'change'>) => useCallback((next: ChangeRequest | null): void => {
  if (next !== null) change(next);
}, [change]);

export { useApplyChange };
