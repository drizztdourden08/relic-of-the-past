/* @layer renderer-hud @kind hook */
import { useCallback, useMemo } from 'react';
import type { HudQuickMenu, HudQuickState, PlacedNode } from '@rotp/hud';
import type { HudMenuDrawing } from '../../../../../compounds/HudNodeRenderer';
import { useMenuHero } from '../../../behavior/useMenuHero';
import { usePressGlyph } from '../../../behavior/usePressGlyph';
import type { QuickRelay } from '../QuickMenuLayer.type';

interface QuickDrawingInput {
  quick: HudQuickMenu;
  state: HudQuickState;
  placed: readonly PlacedNode[];
  send: QuickRelay['send'];
}

const useQuickDrawing = ({ quick, state, placed, send }: QuickDrawingInput): HudMenuDrawing => {
  const pressGlyph = usePressGlyph();
  const hero = useMenuHero(true);
  const { veil } = quick;
  const focus = placed.find(({ id }) => id.endsWith(`#${state.entry ?? ''}`))?.id ?? null;

  const onHover = useCallback((id: string) => {
    const entry = id.split('#').at(-1);
    if (entry) send({ kind: 'point', entry });
  }, [send]);

  return useMemo(() => ({ focus, pressGlyph, hero, veil, onHover }), [focus, hero, onHover, pressGlyph, veil]);
};

export { useQuickDrawing };
