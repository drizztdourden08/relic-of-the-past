/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { AUTO_PACK_ID, menuUse } from '@rotp/input-mapping';
import { activeControllerKind } from '@app/hud/controller-kind';
import { ownPackOf } from '@app/hud/own-pack-of';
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
import { holdsForSecond } from './holds-for-second';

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
    const menu = menuUse(use, roleButtons);
    const held = new Map(pressBindings(menu));
    const isHeldMap = holdsForSecond(menu);
    const family = deviceFamilyOf(bindings.slots, declaredDeviceFamily());
    const own = ownPackOf(activeControllerKind(bindings.slots, family), { packId: layoutPack ?? AUTO_PACK_ID, packs });
    return (press, pack = own.packId) => {
      const binding = held.get(press === 'stick-right' && isHeldMap ? 'map' : press);
      return binding ? glyphForBinding(binding, pack, family, own.packs) : null;
    };
  }, [bindings, assignments, others, layoutPack, packs, roleButtons]);
};

export { usePressGlyph };
