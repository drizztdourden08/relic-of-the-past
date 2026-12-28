/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { AUTO_PACK_ID, withRoleButtons } from '@rotp/input-mapping';
import { functionBindings } from '@app/input/function-bindings';
import { getInputManager } from '@app/input/input-manager/get-input-manager';
import { pressBindings } from '@app/input/menu-presses';
import { useControlSchemeStore } from '@app/stores/control-scheme-store';
import { useFedCoreStore } from '@app/stores/fed-core-store';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import type { HudMenuDrawing } from '../../../compounds/HudNodeRenderer';
import { glyphForBinding } from '../../EnhancedPauseView/behavior/glyph-for-binding';
import { declaredDeviceFamily } from '../../HudLayoutView/behavior/declared-family';
import { deviceFamilyOf } from '../../HudLayoutView/behavior/device-family';
import { useGlyphPacks } from '../../HudLayoutView/behavior/useGlyphPacks';

const usePressGlyph = (roleButtons = false): HudMenuDrawing['pressGlyph'] => {
  const bindings = useControlSchemeStore((s) => s.bindings);
  const assignments = useControlSchemeStore((s) => s.assignments);
  const fedFunctions = useFedCoreStore((s) => s.fed?.functions);
  const others = functionBindings(fedFunctions ?? getInputManager().getFunctionMappings());
  const layoutPack = useHudLayoutStore((s) => s.layout.glyphPack);
  const packs = useGlyphPacks();

  return useMemo(() => {
    if (!bindings) return undefined;
    const use = { bindings, scheme: { assignments }, others };
    const held = new Map(pressBindings(roleButtons ? withRoleButtons(use) : use));
    const family = deviceFamilyOf(bindings.slots, declaredDeviceFamily());
    return (press, pack = layoutPack ?? AUTO_PACK_ID) => {
      const binding = held.get(press);
      return binding ? glyphForBinding(binding, pack, family, packs) : null;
    };
  }, [bindings, assignments, others, layoutPack, packs, roleButtons]);
};

export { usePressGlyph };
