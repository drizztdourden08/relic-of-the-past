/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { keyboardModernBindings } from '@rotp/input-mapping';
import type { ModernSlot } from '@rotp/game-data';
import type { HudMenuDrawing } from '@app/compounds/HudNodeRenderer';
import { pressBindings } from '@app/input/menu-presses';
import { glyphForBinding } from '@app/views/EnhancedPauseView/behavior/glyph-for-binding';
import { deviceFamilyOf } from '@app/views/HudLayoutView/behavior/device-family';
import type { PreviewGlyphs } from './menu-preview.type';

const usePreviewPress = (glyphs: PreviewGlyphs, slots: readonly ModernSlot[]): HudMenuDrawing['pressGlyph'] => {
  const { core, packId, packs } = glyphs;

  return useMemo(() => {
    const bindings = { core: core ?? keyboardModernBindings().core, slots: [...slots] };
    const held = new Map(pressBindings({ bindings, scheme: { assignments: {} }, others: [] }));
    const family = deviceFamilyOf(slots);
    return (press, pack = packId) => {
      const binding = held.get(press);
      return binding ? glyphForBinding(binding, pack, family, packs) : null;
    };
  }, [core, packId, packs, slots]);
};

export { usePreviewPress };
