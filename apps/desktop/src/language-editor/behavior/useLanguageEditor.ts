/* @layer renderer-components @kind hook */
import { useSetNames } from '@rotp/design/packs';
import type { LanguageEditorState } from '../language-editor.type';
import { useEntryText } from './entry-text';
import { useEntryIssues } from './useEntryIssues';
import { useUnkeptText } from './kept-text';
import { useLanguagePack } from './language-pack';
import { useSetEdits } from './useSetEdits';
import { useSetFont } from './useSetFont';
import { useSetLoader } from './useSetLoader';
import { useSetPersistence } from './useSetPersistence';
import { useSetVariables } from './useSetVariables';
import { useUnsavedLines } from './useUnsavedLines';

const useLanguageEditor = (id: string | null, readOnly = false): LanguageEditorState => {
  const { dirty, saving, saveError, markEdited, reset, saveNow: saveSet } = useSetPersistence();
  const { set, setSet, current, loading, error } = useSetLoader({ id, readOnly, reset });
  const edits = useSetEdits({ current, setSet, markEdited, readOnly });
  const names = useSetNames(set);
  const pack = useLanguagePack({ set, names });
  const { variables, terms } = useSetVariables(set, names);
  const issues = useEntryIssues(set, terms, names.formIds);
  const { metrics, sheet } = useSetFont(set?.base);
  const unkept = useUnkeptText(readOnly ? null : id);
  const text = useEntryText({ names, shown: pack.shown, metrics, terms });
  const { work, unsavedLines, saveNow } = useUnsavedLines({
    set, readOnly, text, setEntryTokens: edits.setEntryTokens, saveSet,
  });

  return {
    set, loading, error, dirty: dirty || unsavedLines > 0, saving, saveError, issues, variables, terms, names, pack,
    metrics, sheet, text, work, unsavedLines, unkept, ...edits, saveNow,
  };
};

export { useLanguageEditor };
