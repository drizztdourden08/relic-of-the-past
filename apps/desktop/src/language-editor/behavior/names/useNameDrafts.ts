/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { draftIdOf } from './draft-id-of';
import { NO_DRAFTS } from './name-drafts.constants';
import type { Drafts, NameDraft, NameDrafts } from './name-drafts.type';

const keepWhere = (drafts: Drafts, stays: (draft: NameDraft) => boolean): Drafts => {
  const entries = Object.entries(drafts);
  const kept = entries.filter(([, draft]) => stays(draft));
  return kept.length === entries.length ? drafts : Object.fromEntries(kept);
};

const useNameDrafts = (setId: string | null): NameDrafts => {
  const [drafts, setDrafts] = useState<Drafts>(NO_DRAFTS);

  useEffect(() => { setDrafts(NO_DRAFTS); }, [setId]);

  const textOf = useCallback((key: string | null, form: string): string | null => (
    key === null ? null : (drafts[draftIdOf(key, form)]?.text ?? null)
  ), [drafts]);
  const keep = useCallback((draft: NameDraft) => {
    setDrafts((current) => ({ ...current, [draftIdOf(draft.key, draft.form)]: draft }));
  }, []);
  const drop = useCallback((key: string, form: string) => {
    setDrafts((current) => keepWhere(current, (draft) => draft.key !== key || draft.form !== form));
  }, []);
  const dropAll = useCallback((key: string) => {
    setDrafts((current) => keepWhere(current, (draft) => draft.key !== key));
  }, []);

  return useMemo(() => ({ drafts, textOf, keep, drop, dropAll }), [drafts, textOf, keep, drop, dropAll]);
};

export { useNameDrafts };
