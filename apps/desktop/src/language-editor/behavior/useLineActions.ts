/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import type { LineActionParams, LineActions } from './entry-row.type';

const useLineActions = (params: LineActionParams): LineActions => {
  const { entry: { id }, lines, originalOf } = params;

  return useMemo(() => ({
    onChangeTokens: (next) => lines.setTokens(id, next),
    onUndo: () => lines.undo(id),
    onRedo: () => lines.redo(id),
    onReset: () => {
      const original = originalOf(id);
      if (original !== null) lines.setTokens(id, original);
    },
    onSave: () => lines.commit(id),
    onCancel: () => lines.cancel(id),
  }), [id, lines, originalOf]);
};

export { useLineActions };
