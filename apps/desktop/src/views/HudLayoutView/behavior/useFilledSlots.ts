/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import type { ModernSlot } from '@rotp/game-data';
import { usePadBindings } from '@app/hud/touch-pad-place';
import type { HudNodeContent } from '../../../compounds/HudNodeRenderer';

const useFilledSlots = (held: HudNodeContent['slots']): readonly ModernSlot[] => {
  const bindings = usePadBindings();
  return useMemo(() => (bindings?.slots ?? []).filter(({ index }) => held[index]?.dimmed === false), [bindings, held]);
};

export { useFilledSlots };
