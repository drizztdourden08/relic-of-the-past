/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import type { LanguageSet } from '@rotp/languages';
import { literalTermsOf, variablesOf, withNameVariables } from '@rotp/design/packs';
import type { SetNames } from '@rotp/design/packs';
import { NO_TERMS, NO_VARIABLES } from './language-editor.constants';

const useSetVariables = (set: LanguageSet | null, names: SetNames) => {
  const glossary = set?.glossary;
  const tables = set?.names;
  const stored = set?.variables;
  const variables = useMemo(
    () => (glossary === undefined || tables === undefined
      ? NO_VARIABLES
      : withNameVariables(variablesOf(glossary, tables, stored), names)),
    [glossary, tables, stored, names],
  );
  const terms = useMemo(
    () => (variables === NO_VARIABLES ? NO_TERMS : literalTermsOf(variables)),
    [variables],
  );
  return { variables, terms };
};

export { useSetVariables };
