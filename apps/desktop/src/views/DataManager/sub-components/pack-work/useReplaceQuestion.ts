/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useRef, useState } from 'react';
import type { ReplaceChoice } from '@app/storage/names-packs-store';
import type { ReplaceQuestion } from './pack-work.type';

const useReplaceQuestion = () => {
  const [title, setTitle] = useState<string | null>(null);
  const settle = useRef<((choice: ReplaceChoice | null) => void) | null>(null);

  const ask = useCallback((next: string) => new Promise<ReplaceChoice | null>((resolve) => {
    settle.current = resolve;
    setTitle(next);
  }), []);
  const answer = useCallback((choice: ReplaceChoice | null) => {
    setTitle(null);
    settle.current?.(choice);
    settle.current = null;
  }, []);
  const question = useMemo<ReplaceQuestion>(() => ({ title, answer }), [title, answer]);

  return { ask, question };
};

export { useReplaceQuestion };
