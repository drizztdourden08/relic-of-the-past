/* @layer renderer-components @kind hook */
import { useEffect } from 'react';
import { lineWorkOf } from './line-work-of';
import { NO_SET_WORK } from './line-work.constants';
import type { SetWork } from './line-work.type';
import { useLineWorkStore } from './useLineWorkStore';

const useSetLineWork = (setId: string | null): SetWork => {
  const held = useLineWorkStore((state) => (setId === null ? undefined : state.sets[setId]));
  useEffect(() => { if (setId !== null) lineWorkOf(setId); }, [setId]);
  return held ?? NO_SET_WORK;
};

export { useSetLineWork };
