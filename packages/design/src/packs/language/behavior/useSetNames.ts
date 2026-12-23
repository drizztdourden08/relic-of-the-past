/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import type { LanguageSet } from '@rotp/languages';
import { setNamesOf } from './set-names';
import type { SetNames } from './set-names';
import { EMPTY_SET } from './set-names.constants';

const useSetNames = (set: LanguageSet | null): SetNames => {
  const base = set?.base;
  const nameVariables = set?.nameVariables;
  return useMemo(
    () => setNamesOf(base === undefined ? EMPTY_SET : { base, nameVariables }),
    [base, nameVariables],
  );
};

export { useSetNames };
