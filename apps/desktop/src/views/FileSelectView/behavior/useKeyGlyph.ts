/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { keyboardGlyphPath } from '@rotp/input-mapping';
import type { HudMenuDrawing } from '../../../compounds/HudNodeRenderer';
import { usePressGlyph } from '../../LayoutMenuView';
import { TYPED_GLYPHS } from '../FileSelectView.constants';

const useKeyGlyph = (isTyped: boolean): HudMenuDrawing['pressGlyph'] => {
  const pressGlyph = usePressGlyph();
  return useMemo(() => {
    if (!isTyped) return pressGlyph;
    return (press) => {
      const code = TYPED_GLYPHS[press];
      const assetPath = code === undefined ? null : keyboardGlyphPath(code);
      return assetPath === null ? null : { kind: 'built-in', assetPath };
    };
  }, [isTyped, pressGlyph]);
};

export { useKeyGlyph };
