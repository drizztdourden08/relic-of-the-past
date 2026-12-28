/* @layer renderer-hud @kind hook */
import { useEffect, useMemo } from 'react';
import { layoutQuick } from '@rotp/hud';
import type { HudMenuLayoutInput, HudQuickMenu, HudQuickState, PlacedNode } from '@rotp/hud';
import { dropLayoutMenu } from '../../../behavior/drop-layout-menu';
import { errorText } from '../../../behavior/error-text';

const useQuickPlaced = (quick: HudQuickMenu, state: HudQuickState, input: HudMenuLayoutInput): readonly PlacedNode[] => {
  const { data, size, words, filledSlots, controls } = input;

  const { placed, failure } = useMemo((): { placed: readonly PlacedNode[]; failure: string | null } => {
    try {
      return { placed: layoutQuick(quick, state, { data, size, words, filledSlots, controls }), failure: null };
    } catch (e: unknown) {
      return { placed: [], failure: errorText(e) };
    }
  }, [controls, data, filledSlots, quick, size, state, words]);

  useEffect(() => { if (failure !== null) dropLayoutMenu(failure); }, [failure]);

  return placed;
};

export { useQuickPlaced };
