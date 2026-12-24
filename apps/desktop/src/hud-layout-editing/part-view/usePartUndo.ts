/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { renamedPart } from './renamed-part';
import type { PartUndoInput } from './part-view.type';

const usePartUndo = ({ draft, follow }: PartUndoInput) => {
  const { draft: layout, undoTo, redoTo, undo: stepBack, redo: stepForward } = draft;

  const undo = useCallback(() => {
    const moved = layout && undoTo && renamedPart(layout, undoTo);
    stepBack();
    if (moved) follow(moved.from, moved.to);
  }, [follow, layout, stepBack, undoTo]);

  const redo = useCallback(() => {
    const moved = layout && redoTo && renamedPart(layout, redoTo);
    stepForward();
    if (moved) follow(moved.from, moved.to);
  }, [follow, layout, redoTo, stepForward]);

  return { undo, redo };
};

export { usePartUndo };
