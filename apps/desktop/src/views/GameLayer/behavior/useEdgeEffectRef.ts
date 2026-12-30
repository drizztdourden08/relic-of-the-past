/* @layer renderer-components @kind hook */
import { useRef } from 'react';
import type { RefObject } from 'react';
import { usePictureSwipeStore } from '@app/stores/picture-swipe-store';

const useEdgeEffectRef = (isWanted: boolean): RefObject<boolean> => {
  const hasRest = usePictureSwipeStore((state) => state.hasRest);
  const ref = useRef(isWanted);
  ref.current = isWanted && !hasRest;
  return ref;
};

export { useEdgeEffectRef };
