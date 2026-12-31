/* @layer renderer-components @kind hook */
import { useCallback, useRef } from 'react';
import type { SetExtras } from '../BugReportSection.type';

const useMergedExtras = (setExtras: SetExtras): SetExtras => {
  const parts = useRef<Record<string, unknown>>({});
  return useCallback((part) => {
    parts.current = { ...parts.current, ...part };
    setExtras(parts.current);
  }, [setExtras]);
};

export { useMergedExtras };
