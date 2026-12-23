/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { applyChange, pendingWrites, redoChange, revertDraft, undoChange } from '@rotp/game-core';
import type { ChangeRequest, SaveDraft } from '@rotp/game-core';
import { NO_WARNINGS } from '../SaveStudio.constants';
import { sessionFor } from './session-for';
import { settleAll } from './settle-all';
import type { DraftSession, SaveDraftParams, SaveSession } from './studio-tab.type';

const useSaveDraft = ({ source, settle, warn, readOnly }: SaveDraftParams): SaveSession => {
  const [session, setSession] = useState<DraftSession | null>(null);
  const links = useMemo(() => settleAll(settle), [settle]);

  useEffect(() => {
    setSession((current) => sessionFor(current, source, links));
  }, [source, links]);

  const draft = session !== null && session.key === source?.key ? session.draft : null;

  const step = useCallback((next: (draft: SaveDraft) => SaveDraft) => {
    if (readOnly) return;
    setSession((current) => (current === null ? null : { key: current.key, draft: next(current.draft) }));
  }, [readOnly]);

  const change = useCallback((entry: ChangeRequest) => step((current) => applyChange(current, entry, links)), [step, links]);
  const undo = useCallback(() => step(undoChange), [step]);
  const redo = useCallback(() => step(redoChange), [step]);
  const revert = useCallback(() => step(revertDraft), [step]);

  const dirty = useMemo(() => draft !== null && pendingWrites(draft).length > 0, [draft]);
  const warnings = useMemo(
    () => (draft === null ? NO_WARNINGS : warn.flatMap((mark) => mark(draft.block))),
    [draft, warn],
  );

  return {
    draft,
    readOnly,
    dirty,
    pending: draft?.log.length ?? 0,
    warnings,
    canUndo: (draft?.log.length ?? 0) > 0,
    canRedo: (draft?.undone.length ?? 0) > 0,
    change,
    undo,
    redo,
    revert,
  };
};

export { useSaveDraft };
