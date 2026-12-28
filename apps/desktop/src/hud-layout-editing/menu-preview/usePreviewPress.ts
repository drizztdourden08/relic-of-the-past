/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { keyboardModernBindings, withRoleButtons } from '@rotp/input-mapping';
import type { HudMenuDrawing } from '@app/compounds/HudNodeRenderer';
import { pressBindings } from '@app/input/menu-presses';
import { glyphForBinding } from '@app/views/EnhancedPauseView/behavior/glyph-for-binding';
import { FAMILY_OF_KIND } from '../sample-pads';
import { sampleSlotAssignments } from '../sample-state';
import type { EditorSampleState } from '../sample-state.type';
import type { PreviewGlyphs } from './menu-preview.type';

const usePreviewPress = (
  glyphs: PreviewGlyphs, { slots, controls: { kind } }: Pick<EditorSampleState, 'controls' | 'slots'>, roleButtons = false,
): HudMenuDrawing['pressGlyph'] => {
  const { core, packId, packs } = glyphs;

  return useMemo(() => {
    const bindings = { core: core ?? keyboardModernBindings().core, slots: [...slots] };
    const assignments = roleButtons ? sampleSlotAssignments(slots, false) : {};
    const use = { bindings, scheme: { assignments }, others: [] };
    const held = new Map(pressBindings(roleButtons ? withRoleButtons(use) : use));
    const family = FAMILY_OF_KIND[kind];
    return (press, pack = packId) => {
      const binding = held.get(press);
      return binding ? glyphForBinding(binding, pack, family, packs) : null;
    };
  }, [core, kind, packId, packs, roleButtons, slots]);
};

export { usePreviewPress };
