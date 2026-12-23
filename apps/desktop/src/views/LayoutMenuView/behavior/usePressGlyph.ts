/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { AUTO_PACK_ID } from '@rotp/input-mapping';
import { pressBindings } from '@app/input/menu-presses';
import { useControlSchemeStore } from '@app/stores/control-scheme-store';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import type { HudMenuDrawing } from '../../../compounds/HudNodeRenderer';
import { glyphForBinding } from '../../EnhancedPauseView/behavior/glyph-for-binding';
import { declaredDeviceFamily } from '../../HudLayoutView/behavior/declared-family';
import { deviceFamilyOf } from '../../HudLayoutView/behavior/device-family';
import { useGlyphPacks } from '../../HudLayoutView/behavior/useGlyphPacks';

const usePressGlyph = (): HudMenuDrawing['pressGlyph'] => {
  const bindings = useControlSchemeStore((s) => s.bindings);
  const layoutPack = useHudLayoutStore((s) => s.layout.glyphPack);
  const packs = useGlyphPacks();

  return useMemo(() => {
    if (!bindings) return undefined;
    const held = new Map(pressBindings(bindings.core));
    const family = deviceFamilyOf(bindings.slots, declaredDeviceFamily());
    return (press, pack = layoutPack ?? AUTO_PACK_ID) => {
      const binding = held.get(press);
      return binding ? glyphForBinding(binding, pack, family, packs) : null;
    };
  }, [bindings, layoutPack, packs]);
};

export { usePressGlyph };
