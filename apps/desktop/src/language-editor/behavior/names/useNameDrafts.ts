/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { draftIdOf } from './draft-id-of';
import { keptNameDrafts } from './kept-name-drafts';
import { NO_DRAFTS } from './name-drafts.constants';
import type { Drafts, HeldDrafts, NameDraft, NameDrafts } from './name-drafts.type';

const keepWhere = (drafts: Drafts, stays: (draft: NameDraft) => boolean): Drafts => {
  const entries = Object.entries(drafts);
  const kept = entries.filter(([, draft]) => stays(draft));
  return kept.length === entries.length ? drafts : Object.fromEntries(kept);
};

const withoutDraft = (drafts: Drafts, key: string, form: string): Drafts => (
  keepWhere(drafts, (draft) => draft.key !== key || draft.form !== form)
);

const withoutName = (drafts: Drafts, key: string): Drafts => keepWhere(drafts, (draft) => draft.key !== key);

const changed = (held: HeldDrafts, next: (drafts: Drafts) => Drafts): HeldDrafts => {
  const drafts = next(held.drafts);
  return drafts === held.drafts ? held : { ...held, drafts };
};

const useNameDrafts = (setId: string | null): NameDrafts => {
  const [held, setHeld] = useState<HeldDrafts>({ setId: null, drafts: NO_DRAFTS });
  const drafts = held.setId === setId ? held.drafts : NO_DRAFTS;

  useEffect(() => {
    setHeld({ setId, drafts: setId === null ? NO_DRAFTS : keptNameDrafts.read(setId) });
  }, [setId]);
  useEffect(() => {
    if (held.setId !== null) keptNameDrafts.write(held.setId, held.drafts);
  }, [held]);

  const textOf = useCallback((key: string | null, form: string): string | null => (
    key === null ? null : (drafts[draftIdOf(key, form)]?.text ?? null)
  ), [drafts]);
  const keep = useCallback((draft: NameDraft) => {
    setHeld((current) => changed(current, (from) => ({ ...from, [draftIdOf(draft.key, draft.form)]: draft })));
  }, []);
  const drop = useCallback((key: string, form: string) => {
    setHeld((current) => changed(current, (from) => withoutDraft(from, key, form)));
  }, []);
  const dropAll = useCallback((key: string) => {
    setHeld((current) => changed(current, (from) => withoutName(from, key)));
  }, []);

  return useMemo(() => ({ drafts, textOf, keep, drop, dropAll }), [drafts, textOf, keep, drop, dropAll]);
};

export { useNameDrafts };
