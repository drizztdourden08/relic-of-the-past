/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { choiceNames } from './choice-names';
import { namesForPlace } from './names-for-place';
import { useLayoutRefs } from './useLayoutRefs';

const useKnownNames = (insideRepeat: boolean, extraNames?: readonly string[]): readonly string[] => {
  const { place, choices } = useLayoutRefs();
  return useMemo(
    () => [
      ...namesForPlace(place, insideRepeat).extraNames, ...choiceNames({ place, choices }), ...(extraNames ?? []),
    ],
    [place, choices, insideRepeat, extraNames],
  );
};

export { useKnownNames };
