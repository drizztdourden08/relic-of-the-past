/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { keyboardGlyphPath } from '@rotp/input-mapping';
import type { HudMenuDrawing } from '../../../compounds/HudNodeRenderer';
import { usePressGlyph } from '../../LayoutMenuView';
import { ANY_KEY_GLYPH, TYPED_GLYPHS } from '../FileSelectView.constants';

const useKeyGlyph = (isTyped: boolean): HudMenuDrawing['pressGlyph'] => {
  const pressGlyph = usePressGlyph();
  return useMemo(() => {
    if (!isTyped) return pressGlyph;
    return (press) => {
      const code = TYPED_GLYPHS[press];
      const ownPath = press === 'confirm' ? ANY_KEY_GLYPH : null;
      const assetPath = code === undefined ? ownPath : keyboardGlyphPath(code);
      return assetPath === null ? null : { kind: 'built-in', assetPath };
    };
  }, [isTyped, pressGlyph]);
};

export { useKeyGlyph };
