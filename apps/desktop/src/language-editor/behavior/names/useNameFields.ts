/* @layer renderer-components @kind hook */
import { useCallback, useMemo } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import { BASE_FORM, MENU_FORM } from '@rotp/languages';
import type { NameFormRow } from '@rotp/design/packs';
import { baseHelpOf } from './base-help-of';
import { draftProblemOf } from './draft-problem-of';
import { formLabelOf } from './form-label-of';
import type { NameProblem } from './name-drafts.type';
import type { NameFieldsParams } from './name-fields.type';
import { nameFormsOf } from './name-forms-of';
import { nameTextsOf } from './name-texts-of';
import { useNameLetters } from './useNameLetters';

const useNameFields = (params: NameFieldsParams) => {
  const { nameKey, entry, value, declaration, rules, reader, drafts } = params;
  const { textOf } = drafts;

  const wordOf = useText();

  const forms = useMemo<NameFormRow[]>(
    () => nameFormsOf(value, rules, (spec) => wordOf(formLabelOf(spec)))
      .map((row) => ({ ...row, override: textOf(nameKey, row.id) ?? row.override })),
    [value, rules, wordOf, textOf, nameKey],
  );
  const problemOf = useCallback((form: string): NameProblem | null => {
    const text = textOf(nameKey, form);
    return text === null || nameKey === null ? null : draftProblemOf({ key: nameKey, form, text }, entry, reader);
  }, [textOf, nameKey, entry, reader]);

  const stored = nameTextsOf(value, declaration, rules);
  const base = textOf(nameKey, BASE_FORM) ?? stored.base;
  const menu = stored.menu === null ? null : textOf(nameKey, MENU_FORM) ?? stored.menu;
  const letters = useNameLetters(base, menu, reader);
  const waiting = nameKey !== null && Object.values(drafts.drafts).some((draft) => draft.key === nameKey);
  const baseHelp = useMemo(() => baseHelpOf(entry, base), [entry, base]);

  return { base, menu, forms, problemOf, waiting, baseHelp, ...letters };
};

export { useNameFields };
