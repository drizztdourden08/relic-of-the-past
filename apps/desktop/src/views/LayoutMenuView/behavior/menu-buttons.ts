/* @layer renderer-hud @kind logic */
import type { FunctionMapping } from '@rotp/features';
import type { ModernBindings } from '@rotp/game-data';
import type { MenuGame } from '@app/hud/menu-data';
import { functionBindings } from '@app/input/function-bindings';
import { getInputManager } from '@app/input/input-manager/get-input-manager';
import { sideSlots } from '@app/input/menu-presses';

const menuButtons = (
  bindings: ModernBindings | null, assignments: MenuGame['assignments'], fedFunctions?: readonly FunctionMapping[],
): Pick<MenuGame, 'sideSlots' | 'slots'> => {
  if (!bindings) return { slots: [], sideSlots: [] };
  const others = functionBindings(fedFunctions ?? getInputManager().getFunctionMappings());
  return { slots: bindings.slots, sideSlots: sideSlots({ bindings, scheme: { assignments }, others }) };
};

export { menuButtons };
