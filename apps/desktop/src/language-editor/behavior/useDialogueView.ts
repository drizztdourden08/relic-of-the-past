/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import { buildVariableIndex } from '@rotp/languages';
import type { DialogueEntry } from '@rotp/languages';
import { languageConfigOf } from '@rotp/asset-extraction';
import { filterEntriesByHits, proseOf, useTranslationSearch } from '@rotp/design/packs';
import type { EntryFilter } from '../sub-components/DialogueTab.type';
import { NO_ENTRIES } from '../LanguageEditor.constants';
import type { LanguageEditorState } from '../language-editor.type';
import { useEntryWords } from './entry-words';
import { useOriginalLines } from './original-lines';
import { selectEntries } from './select-entries';
import { selectionOf } from './selection-of';
import { useEntryDraft } from './useEntryDraft';
import { useEntryOpen } from './useEntryOpen';

const useDialogueView = (editor: LanguageEditorState, readOnly: boolean) => {
  const { set, issues, variables, terms, metrics, sheet, text, work, setEntryTokens } = editor;
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<EntryFilter>('all');

  const dialogue = set?.dialogue ?? NO_ENTRIES;
  const cfg = useMemo(() => (set ? languageConfigOf(set.base) : null), [set]);
  const variableIndex = useMemo(() => buildVariableIndex(variables), [variables]);
  const readTextOf = useCallback(
    (entry: DialogueEntry) => proseOf(text.readOf(entry.tokens), variableIndex),
    [text, variableIndex],
  );
  const search = useTranslationSearch(set, query, readTextOf);

  const { view, selected, open, close, setMode } = useEntryOpen({ work });
  const draft = useEntryDraft({
    setId: readOnly ? null : (set?.id ?? null), entries: dialogue, work, startOf: text.startOf, onCommit: setEntryTokens,
  });
  const originalOf = useOriginalLines(readOnly ? null : set);

  const lines = useMemo(() => ({
    ...draft,
    commit: (id: number) => { draft.commit(id); setMode(id, 'read'); },
    cancel: (id: number) => { draft.cancel(id); setMode(id, 'read'); },
  }), [draft, setMode]);

  const entries = useMemo(() => selectEntries({
    entries: filterEntriesByHits(dialogue, search.hits, search.applied), filter, issues, work,
  }), [dialogue, search.hits, search.applied, filter, issues, work]);

  const words = useEntryWords();
  const selection = useMemo(
    () => selectionOf({ dialogue, selected, text, work, variables: variableIndex, issues, words }),
    [dialogue, selected, text, work, variableIndex, issues, words],
  );

  return {
    dialogue,
    selection,
    find: { query, filter, setQuery, setFilter },
    tabProps: {
      entries, total: dialogue.length, issues, query, filter, cfg, glossary: terms, variables, variableIndex,
      metrics, sheet, text, work, lines, view, originalOf, highlight: search.applied,
      structureMode: set?.structure ?? 'continuous',
      onOpen: open, onClose: close, onModeChange: setMode,
    },
  };
};

export { useDialogueView };
