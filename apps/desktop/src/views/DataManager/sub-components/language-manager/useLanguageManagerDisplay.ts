/* @layer renderer-components @kind hook */
import { useT } from '@drizztdourden08/brock-react';
import { useCallback, useMemo } from 'react';
import type { LanguageSetSummary } from '@rotp/languages';
import { setLabel as labelOfSet } from '../set-label';
import type { LanguageManagerDisplayParams } from './language-manager.type';

const useLanguageManagerDisplay = ({ languages, packFor }: LanguageManagerDisplayParams) => {
  const t = useT();
  const setLabel = useCallback((set: LanguageSetSummary) => labelOfSet(set, t), [t]);
  const isInstalled = useCallback((code: string) => packFor(code) !== null, [packFor]);
  const ownSets = useMemo(() => languages.filter((set) => !isInstalled(set.id)), [languages, isInstalled]);

  return { setLabel, isInstalled, ownSets };
};

export { useLanguageManagerDisplay };
