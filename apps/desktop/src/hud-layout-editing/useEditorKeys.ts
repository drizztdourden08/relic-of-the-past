/* @layer renderer-components @kind hook */
import { useEffect, useRef } from 'react';
import { isTextEntry } from './is-text-entry';
import type { EditorKeysInput } from './layout-actions.type';

const commandOf = (event: KeyboardEvent): keyof EditorKeysInput | null => {
  if (!(event.ctrlKey || event.metaKey) || event.altKey) return null;
  const key = event.key.toLowerCase();
  if (key === 's') return 'save';
  if (isTextEntry(event.target)) return null;
  if (key === 'y' || (key === 'z' && event.shiftKey)) return 'redo';
  return key === 'z' ? 'undo' : null;
};

const useEditorKeys = (input: EditorKeysInput): void => {
  const api = useRef(input);
  api.current = input;

  useEffect(() => {
    const onKey = (event: KeyboardEvent): void => {
      const command = commandOf(event);
      if (!command) return;
      event.preventDefault();
      api.current[command]();
    };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); };
  }, []);
};

export { useEditorKeys };
