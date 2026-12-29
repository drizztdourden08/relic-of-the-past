/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import { useSafeAreaInsets } from '@drizztdourden08/brock-react';
import { useTouchProfileActive } from '@app/input/touch-pad/useTouchProfileActive';
import { ON_PICTURE } from './touch-pad-place.constants';

const useHudStage = (): CSSProperties => {
  const isTouch = useTouchProfileActive();
  const { top, right, bottom, left } = useSafeAreaInsets();

  return useMemo(() => (
    isTouch ? { position: 'fixed', inset: `${top}px ${Math.max(left, right)}px ${bottom}px` } : ON_PICTURE
  ), [bottom, isTouch, left, right, top]);
};

export { useHudStage };
