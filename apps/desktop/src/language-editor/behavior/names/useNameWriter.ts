/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { BASE_FORM, MENU_FORM } from '@rotp/languages';
import { draftProblemOf } from './draft-problem-of';
import type { NameWriterParams } from './name-writer.type';
import { withBase } from './with-base';
import { withForm } from './with-form';

const useNameWriter = (params: NameWriterParams) => {
  const { entry, reader, drafts, store } = params;
  const { keep, drop } = drafts;

  const write = useCallback((form: string, text: string) => {
    if (!entry) return;
    const { key } = entry.declaration;
    const draft = { key, form, text };
    if (draftProblemOf(draft, entry, reader) !== null) {
      keep(draft);
      return;
    }
    drop(key, form);
    store((from) => (form === BASE_FORM ? withBase(from, text, entry.baseline) : withForm(from, form, text)));
  }, [entry, reader, keep, drop, store]);

  const setBase = useCallback((text: string) => write(BASE_FORM, text), [write]);
  const setMenu = useCallback((text: string) => write(MENU_FORM, text), [write]);

  return { setBase, setMenu, setForm: write };
};

export { useNameWriter };
