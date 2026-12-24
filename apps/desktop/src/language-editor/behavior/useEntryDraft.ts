/* @layer renderer-components @kind hook */
import { useMemo, useRef } from 'react';
import type { EntryDraftActions, EntryDraftParams } from './entry-draft.type';
import { cancelledLine, changeLine, savedLine, stepLine, updateLine } from './line-work';

const useEntryDraft = (params: EntryDraftParams): EntryDraftActions => {
  const live = useRef(params);
  live.current = params;

  return useMemo(() => {
    const startFor = (id: number) => {
      const { entries, startOf } = live.current;
      const entry = entries.find((candidate) => candidate.id === id);
      return entry === undefined ? null : startOf(entry);
    };

    const step = (entryId: number, by: 'undo' | 'redo'): void => {
      const { setId } = live.current;
      const start = startFor(entryId);
      if (setId === null || start === null) return;
      updateLine({ setId, entryId, change: (work) => stepLine({ work, start, by }) });
    };

    return {
      setTokens: (entryId, tokens) => {
        const { setId } = live.current;
        const start = startFor(entryId);
        if (setId === null || start === null) return;
        updateLine({ setId, entryId, change: (work) => changeLine({ work, start, tokens, now: Date.now() }) });
      },
      commit: (entryId) => {
        const { setId, work, onCommit } = live.current;
        const tokens = work[entryId]?.tokens ?? null;
        if (setId === null || tokens === null) return;
        onCommit(entryId, tokens);
        updateLine({ setId, entryId, change: savedLine });
      },
      cancel: (entryId) => {
        const { setId } = live.current;
        if (setId !== null) updateLine({ setId, entryId, change: cancelledLine });
      },
      undo: (entryId) => step(entryId, 'undo'),
      redo: (entryId) => step(entryId, 'redo'),
    };
  }, []);
};

export { useEntryDraft };
