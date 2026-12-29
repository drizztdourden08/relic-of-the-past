/* @layer renderer-hud @kind hook */
import { useLayoutEffect, useMemo, useState } from 'react';
import { useSafeAreaInsets } from '@drizztdourden08/brock-react';
import type { ModernSlot } from '@rotp/game-data';
import type { HudTouchPad, Rect } from '@rotp/hud';
import { touchPadPlace, useActiveTouchLayout } from '@app/hud/touch-pad-place';
import type { HudViewport } from '../HudLayoutView.type';

const usePadPlace = ({ containerRef, scale, view }: HudViewport, slots: readonly ModernSlot[]): HudTouchPad | null => {
  const touch = useActiveTouchLayout();
  const insets = useSafeAreaInsets();
  const [picture, setPicture] = useState<Rect | null>(null);

  useLayoutEffect(() => {
    const box = containerRef.current?.getBoundingClientRect();
    if (box) setPicture({ x: box.left, y: box.top, w: box.width, h: box.height });
  }, [containerRef, scale, touch, view]);

  return useMemo(
    () => (touch && picture ? touchPadPlace({ ...touch, picture, scale, view, insets, slots }) : null),
    [insets, picture, scale, slots, touch, view],
  );
};

export { usePadPlace };
