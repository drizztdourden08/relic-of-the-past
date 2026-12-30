/* @layer renderer-hud @kind logic */
import type { FunctionMapping } from '@rotp/features';
import type { ModernBindings } from '@rotp/game-data';
import type { MenuGame } from '@app/hud/menu-data';
import { activeControllerKind } from '@app/hud/controller-kind';
import { functionBindings } from '@app/input/function-bindings';
import { getInputManager } from '@app/input/input-manager/get-input-manager';
import { freeTriggers, secondStick, sideSlots } from '@app/input/menu-presses';
import { declaredDeviceFamily } from '../../HudLayoutView/behavior/declared-family';
import { deviceFamilyOf } from '../../HudLayoutView/behavior/device-family';
import { holdsForSecond } from './holds-for-second';

const menuButtons = (
  bindings: ModernBindings | null, assignments: MenuGame['assignments'], fedFunctions?: readonly FunctionMapping[],
): Pick<MenuGame, 'freeTriggers' | 'holdsForSecond' | 'secondStick' | 'sideSlots' | 'slots'> => {
  if (!bindings) return { slots: [], sideSlots: [], freeTriggers: [], holdsForSecond: false, secondStick: 0 };
  const { slots } = bindings;
  const others = functionBindings(fedFunctions ?? getInputManager().getFunctionMappings());
  const use = { bindings, scheme: { assignments }, others };
  const kind = activeControllerKind(slots, deviceFamilyOf(slots, declaredDeviceFamily()));
  return {
    slots, sideSlots: sideSlots(use), freeTriggers: freeTriggers(use, kind), holdsForSecond: holdsForSecond(use), secondStick: secondStick(kind),
  };
};

export { menuButtons };
