/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import type { CurrentRoot } from './layout-roots';
import type { NodeEdits } from './node-edits.type';

type Jump = (screen: string, element?: string) => void;

const useJump = ({ open }: Pick<CurrentRoot, 'open'>, { selectIn }: Pick<NodeEdits, 'selectIn'>): Jump =>
  useCallback((screen, element) => {
    open(screen);
    selectIn(screen, element ?? null);
  }, [open, selectIn]);

export { useJump };
export type { Jump };
