/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { BASE_FORM, MENU_FORM } from '@rotp/languages';
import { draftProblemOf } from './draft-problem-of';
import type { NameWriterParams } from './name-writer.type';
import { withDraftText } from './with-draft-text';

const useNameWriter = (params: NameWriterParams) => {
  const { entry, reader, drafts, store } = params;
  const { keep, drop, textOf } = drafts;

  const write = useCallback((form: string, text: string) => {
    if (!entry) return;
    const { key } = entry.declaration;
    const draft = { key, form, text };
    const hasProblem = draftProblemOf(draft, entry, reader) !== null;
    if (hasProblem || (form === BASE_FORM && text === '')) keep(draft);
    else drop(key, form);
    if (!hasProblem) store((from) => withDraftText(from, draft, entry, textOf(key, BASE_FORM) === ''));
  }, [entry, reader, keep, drop, textOf, store]);

  const setBase = useCallback((text: string) => write(BASE_FORM, text), [write]);
  const setMenu = useCallback((text: string) => write(MENU_FORM, text), [write]);

  return { setBase, setMenu, setForm: write };
};

export { useNameWriter };
