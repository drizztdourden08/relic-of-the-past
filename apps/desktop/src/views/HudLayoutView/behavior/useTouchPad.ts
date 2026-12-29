/* @layer renderer-hud @kind hook */
import { useLayoutEffect, useMemo } from 'react';
import type { HudTouchPad } from '@rotp/hud';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useTouchControlsStore } from '@app/stores/touch-controls-store';
import type { HudNodeContent } from '../../../compounds/HudNodeRenderer';
import type { HudViewport } from '../HudLayoutView.type';
import { NOT_DRESSED } from './touch-pad.constants';
import { useFilledSlots } from './useFilledSlots';
import { usePadPlace } from './usePadPlace';

const useTouchPad = (viewport: HudViewport, held: HudNodeContent['slots']): HudTouchPad | null => {
  const inMenu = useGameUIStore((s) => s.hostMenu.holding && s.mode === 'paused_menu');
  const setDressed = useTouchControlsStore((s) => s.setDressed);
  const place = usePadPlace(viewport, useFilledSlots(held));
  const pad = inMenu ? null : place;
  const dressed = useMemo(() => pad?.spots.map(({ button }) => button) ?? NOT_DRESSED, [pad]);

  useLayoutEffect(() => {
    setDressed(dressed);
    return () => setDressed(NOT_DRESSED);
  }, [dressed, setDressed]);

  return pad;
};

export { useTouchPad };
