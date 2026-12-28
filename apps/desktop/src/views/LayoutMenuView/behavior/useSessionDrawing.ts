/* @layer renderer-hud @kind hook */
import { useCallback, useMemo } from 'react';
import type { HudMenuDrawing } from '../../../compounds/HudNodeRenderer';
import type { DrawingInput } from './session-drawing.type';
import { usePressGlyph } from './usePressGlyph';

const useSessionDrawing = ({ menu, hero, snapshot, open, focus, send }: DrawingInput): HudMenuDrawing => {
  const pressGlyph = usePressGlyph(menu.roleButtons);
  const { veil } = menu;

  const onHover = useCallback((at: string) => {
    if (open) send(() => ({ kind: 'point', at }));
  }, [open, send]);
  const onPress = useCallback((at: string) => {
    if (!open) return;
    send(() => ({ kind: 'point', at }));
    send(() => ({ kind: 'press', on: 'confirm' }));
  }, [open, send]);

  return useMemo(
    () => ({ focus, pressGlyph, hero, snapshot, veil, onHover, onPress }),
    [focus, hero, onHover, onPress, pressGlyph, snapshot, veil],
  );
};

export { useSessionDrawing };
