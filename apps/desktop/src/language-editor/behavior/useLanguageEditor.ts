/* @layer renderer-components @kind hook */
import { useSetNames } from '@rotp/design/packs';
import type { LanguageEditorState } from '../language-editor.type';
import { useEntryIssues } from './useEntryIssues';
import { useSetEdits } from './useSetEdits';
import { useSetLoader } from './useSetLoader';
import { useSetPersistence } from './useSetPersistence';
import { useSetVariables } from './useSetVariables';

const useLanguageEditor = (id: string | null, readOnly = false): LanguageEditorState => {
  const { dirty, saving, saveError, markEdited, reset, saveNow } = useSetPersistence();
  const { set, setSet, current, loading, error } = useSetLoader(id, reset);
  const edits = useSetEdits({ current, setSet, markEdited, readOnly });
  const names = useSetNames(set);
  const { variables, terms } = useSetVariables(set, names);
  const issues = useEntryIssues(set, terms, names.formIds);

  return {
    set, loading, error, dirty, saving, saveError, issues, variables, terms, names,
    ...edits, saveNow,
  };
};

export { useLanguageEditor };
