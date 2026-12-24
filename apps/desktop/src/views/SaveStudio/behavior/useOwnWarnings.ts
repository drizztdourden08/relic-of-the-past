/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { fieldById } from '@rotp/game-core';
import type { SaveWarning } from '@rotp/game-core';
import type { StudioTabDef } from './studio-tab.type';

const useOwnWarnings = (warnings: readonly SaveWarning[], owns: StudioTabDef['owns']): SaveWarning[] => (
  useMemo(() => warnings.filter(({ fieldId }) => {
    const field = fieldId === null ? null : fieldById(fieldId);
    return field !== null && owns(field);
  }), [warnings, owns])
);

export { useOwnWarnings };
