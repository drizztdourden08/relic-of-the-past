/* @layer renderer-lib @kind hook */
import { useEffect } from 'react';
import { useControlSchemeStore } from '@app/stores/control-scheme-store';
import { applyLayoutInUse } from './apply-layout-in-use';

const useLayoutInUse = (): void => {
  const layoutId = useControlSchemeStore((s) => s.bindings?.layoutId);

  useEffect(() => {
    const abort = new AbortController();
    void applyLayoutInUse(layoutId, () => abort.signal.aborted);
    return () => { abort.abort(); };
  }, [layoutId]);
};

export { useLayoutInUse };
