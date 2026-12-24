/* @layer renderer-hud @kind hook */
import { useCallback, useMemo } from 'react';
import { entryAt } from '@rotp/hud';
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
  const { root, veil } = quick;
  const focus = placed.find(({ id }) => {
    const at = entryAt(root, id);
    return at !== null && at.entry === state.entry && at.list === state.list;
  })?.id ?? null;

  const onHover = useCallback((id: string) => {
    const at = entryAt(root, id);
    if (at) send({ kind: 'point', ...at });
  }, [root, send]);

  return useMemo(() => ({ focus, pressGlyph, hero, veil, onHover }), [focus, hero, onHover, pressGlyph, veil]);
};

export { useQuickDrawing };
