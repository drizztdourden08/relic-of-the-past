/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { onTouchButtons, withPalette } from '@rotp/hud';
import { usePadBindings } from '@app/hud/touch-pad-place';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import type { HudDrawing, HudViewport } from '../../HudLayoutView/HudLayoutView.type';
import { useFilledSlots } from '../../HudLayoutView/behavior/useFilledSlots';
import { usePadPlace } from '../../HudLayoutView/behavior/usePadPlace';
import { usePlacedLayout } from '../../HudLayoutView/behavior/usePlacedLayout';
import { NO_SLOTS, NO_TARGETS } from './menu-pointer.constants';
import type { TouchTargetSet } from './menu-pointer.type';

const useTouchTargets = (viewport: HudViewport, { ctx, art }: HudDrawing): TouchTargetSet => {
  const layout = withPalette(useHudLayoutStore((s) => s.layout));
  const { buttons } = usePlacedLayout(layout, viewport.view, ctx);
  const pad = usePadPlace(viewport, usePadBindings()?.slots ?? NO_SLOTS);
  const filled = useFilledSlots(art.content.slots);

  return useMemo(() => {
    if (!pad) return NO_TARGETS;
    const { spots, view } = pad;
    const held = spots.filter(({ slot }) => filled.some(({ index }) => index === slot));
    return { spots, nodes: onTouchButtons(buttons, held, view) };
  }, [buttons, filled, pad]);
};

export { useTouchTargets };
