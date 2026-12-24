/* @layer renderer-components @kind hook */
import { useCallback, useMemo } from 'react';
import { applyLayoutInUse } from '@app/hud/layout-in-use';
import type { EditorSchemes, LayoutInUse } from './editor-schemes.type';

const useLayoutInUseChoice = (schemes: EditorSchemes): LayoutInUse => {
  const { selected, assignLayout } = schemes;
  const schemeId = selected?.id ?? null;
  const layoutId = selected?.layoutId ?? null;
  const schemeName = selected?.name ?? null;

  const choose = useCallback((next: string) => {
    if (!schemeId) return;
    void (async () => {
      await assignLayout(schemeId, next);
      await applyLayoutInUse(next);
    })();
  }, [assignLayout, schemeId]);

  const afterSave = useCallback((saved: string, openedFrom: string | null) => {
    if (layoutId === saved) void applyLayoutInUse(saved);
    else if (layoutId !== null && layoutId === openedFrom) choose(saved);
  }, [choose, layoutId]);

  return useMemo(() => ({ layoutId, schemeName, choose, afterSave }), [afterSave, choose, layoutId, schemeName]);
};

export { useLayoutInUseChoice };
