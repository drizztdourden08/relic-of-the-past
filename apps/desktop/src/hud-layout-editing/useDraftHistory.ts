/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import { EMPTY_HISTORY, recordChange, recordStep, stepHistory } from './draft-history';
import type { HudLayout } from '@rotp/hud';
import type { DraftHistoryApi, StepOptions } from './draft-history';

const useDraftHistory = (): DraftHistoryApi => {
  const [history, setHistory] = useState(EMPTY_HISTORY);

  const change = useCallback((edit: (doc: HudLayout) => HudLayout) => {
    setHistory((current) => (current.present ? recordChange(current, edit(current.present), Date.now()) : current));
  }, []);

  const step = useCallback((edit: (doc: HudLayout) => HudLayout, { joinsNext = false }: StepOptions = {}) => {
    const stamp = joinsNext ? Date.now() : 0;
    setHistory((current) => (current.present ? recordStep(current, edit(current.present), stamp) : current));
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
    undoTo: history.past.at(-1) ?? null,
    redoTo: history.future[0] ?? null,
    change, step, open, settle, undo, redo,
  }), [change, history, open, redo, settle, step, undo]);
};

export { useDraftHistory };
