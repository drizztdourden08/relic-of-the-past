/* @layer renderer-lib @kind logic */
import { hasTriggers } from '@rotp/hud';
import type { HudControllerKind, HudMenuPress } from '@rotp/hud';
import { sameControl } from '@rotp/input-mapping';
import type { ExtraVerbUse } from '@rotp/input-mapping';
import { TRIGGER_POSITIONS } from './menu-presses.constants';
import { pressBindings } from './press-bindings';

const freeTriggers = (use: ExtraVerbUse, kind: HudControllerKind): HudMenuPress[] => {
  if (!hasTriggers(kind)) return [];
  const { slots } = use.bindings;
  return pressBindings(use).flatMap(([press, binding]) => {
    const at = TRIGGER_POSITIONS.get(press);
    if (!at || binding.type === 'none') return [];
    return slots.some((slot) => slot.position === at || sameControl(slot.binding, binding)) ? [] : [press];
  });
};

export { freeTriggers };
