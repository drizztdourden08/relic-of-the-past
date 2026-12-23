/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import { EMPTY_HISTORY, recordChange, stepHistory } from './draft-history';
import type { HudLayout } from '@rotp/hud';
import type { DraftHistoryApi } from './draft-history';

const useDraftHistory = (): DraftHistoryApi => {
  const [history, setHistory] = useState(EMPTY_HISTORY);

  const change = useCallback((edit: (doc: HudLayout) => HudLayout) => {
    setHistory((current) => (current.present ? recordChange(current, edit(current.present), Date.now()) : current));
  }, []);

  const open = useCallback((doc: HudLayout | null) => {
    setHistory({ ...EMPTY_HISTORY, present: doc });
  }, []);

  const settle = useCallback((edit: (doc: HudLayout) => HudLayout) => {
    setHistory((current) => (current.present ? { ...current, present: edit(current.present), stamp: 0 } : current));
  }, []);

  const undo = useCallback(() => { setHistory((current) => stepHistory(current, 'undo')); }, []);
  const redo = useCallback(() => { setHistory((current) => stepHistory(current, 'redo')); }, []);

  return useMemo(() => ({
    doc: history.present,
    canUndo: history.past.length > 0,
    canRedo: history.future.length > 0,
    change, open, settle, undo, redo,
  }), [change, history, open, redo, settle, undo]);
};

export { useDraftHistory };
