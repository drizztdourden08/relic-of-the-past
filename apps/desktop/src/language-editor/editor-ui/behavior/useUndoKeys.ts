/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import type { KeyboardEvent } from 'react';
import type { UndoKeysParams } from './undo-keys.type';

const stepOf = (event: KeyboardEvent<HTMLElement>): 'undo' | 'redo' | null => {
  if ((!event.ctrlKey && !event.metaKey) || event.altKey) return null;
  const key = event.key.toLowerCase();
  if (key === 'z') return event.shiftKey ? 'redo' : 'undo';
  return key === 'y' ? 'redo' : null;
};

const isField = (target: EventTarget): boolean =>
  target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement;

const useUndoKeys = (params: UndoKeysParams) => {
  const { disabled, onUndo, onRedo } = params;

  return useCallback((event: KeyboardEvent<HTMLElement>) => {
    const step = stepOf(event);
    if (step === null || isField(event.target)) return;
    event.preventDefault();
    event.stopPropagation();
    if (disabled) return;
    if (step === 'undo') onUndo();
    else onRedo();
  }, [disabled, onUndo, onRedo]);
};

export { useUndoKeys };
