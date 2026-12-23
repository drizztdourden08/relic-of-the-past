/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { buildVariableIndex } from '@rotp/languages';
import type { LanguageSet } from '@rotp/languages';
import { withNameVariables } from './set-names';
import { literalTermsOf, variablesOf } from './set-variables';
import { useSetNames } from './useSetNames';
import type { SetVariables } from './language-behavior.type';

const useSetVariables = (set: LanguageSet): SetVariables => {
  const { glossary, names, variables: stored } = set;
  const setNames = useSetNames(set);
  const variables = useMemo(
    () => withNameVariables(variablesOf(glossary, names, stored), setNames),
    [glossary, names, stored, setNames],
  );
  const terms = useMemo(() => literalTermsOf(variables), [variables]);
  const index = useMemo(() => buildVariableIndex(variables), [variables]);
  return useMemo(() => ({ variables, terms, index }), [variables, terms, index]);
};

export { useSetVariables };
