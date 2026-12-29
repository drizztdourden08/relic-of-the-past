/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import type { HudMenuDrawing } from '../../../compounds/HudNodeRenderer';
import type { DrawingInput } from './session-drawing.type';
import { usePressGlyph } from './usePressGlyph';

const useSessionDrawing = ({ menu, hero, snapshot, focus }: DrawingInput): HudMenuDrawing => {
  const pressGlyph = usePressGlyph(menu.roleButtons);
  const { veil } = menu;

  return useMemo(() => ({ focus, pressGlyph, hero, snapshot, veil }), [focus, hero, pressGlyph, snapshot, veil]);
};

export { useSessionDrawing };
