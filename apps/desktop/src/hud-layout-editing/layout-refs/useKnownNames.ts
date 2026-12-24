/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { namesForPlace } from './names-for-place';
import { useLayoutRefs } from './useLayoutRefs';

const useKnownNames = (insideRepeat: boolean, extraNames?: readonly string[]): readonly string[] => {
  const { place } = useLayoutRefs();
  return useMemo(
    () => [...namesForPlace(place, insideRepeat).extraNames, ...(extraNames ?? [])],
    [place, insideRepeat, extraNames],
  );
};

export { useKnownNames };
