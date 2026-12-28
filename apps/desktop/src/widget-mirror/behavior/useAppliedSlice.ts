/* @layer renderer-app @kind hook */
import { useEffect } from 'react';
import { useWidgetSlice } from '@drizztdourden08/brock-react';

const useAppliedSlice = <T>(kind: string, apply: (slice: T) => void): void => {
  const slice = useWidgetSlice<T>(kind);
  useEffect(() => {
    if (slice !== undefined) apply(slice);
  }, [slice, apply]);
};

export { useAppliedSlice };
