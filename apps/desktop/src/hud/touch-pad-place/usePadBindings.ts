/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import type { ModernBindings } from '@rotp/game-data';
import { useControlSchemeStore } from '@app/stores/control-scheme-store';
import { touchPositionOf } from './touch-position-of';
import { useActiveTouchLayout } from './useActiveTouchLayout';

const usePadBindings = (): ModernBindings | null => {
  const bindings = useControlSchemeStore((s) => s.bindings);
  const touch = useActiveTouchLayout();

  return useMemo(() => {
    if (!bindings || !touch) return bindings;
    const onScreen = new Set(touch.layout.buttons.map(touchPositionOf));
    return { ...bindings, slots: bindings.slots.filter(({ position }) => position !== undefined && onScreen.has(position)) };
  }, [bindings, touch]);
};

export { usePadBindings };
