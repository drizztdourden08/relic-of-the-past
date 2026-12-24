/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import type { Jump } from './jump.type';
import type { CurrentRoot } from './layout-roots';
import type { NodeEdits } from './node-edits.type';

const useJump = ({ open }: Pick<CurrentRoot, 'open'>, { selectIn }: Pick<NodeEdits, 'selectIn'>): Jump =>
  useCallback((screen, element) => {
    open(screen);
    selectIn(screen, element ?? null);
  }, [open, selectIn]);

export { useJump };
