/* @layer renderer-lib @kind logic */
import { KEYBOARD_DEFAULT } from '@rotp/input-mapping';
import { CORE_PRESSES, KEYBOARD_PRESSES, KEYBOARD_TRIGGERS, NO_BINDING, PAD_PRESSES } from './menu-presses.constants';
import type { CoreBindings, InputBinding, SnesButton } from '@rotp/game-data';
import type { HudMenuPress } from '@rotp/hud';

type PressBinding = readonly [HudMenuPress, InputBinding];

const keyOf = (button: SnesButton): InputBinding =>
  KEYBOARD_DEFAULT.defaultMappings.find(mapping => mapping.snesButton === button)?.binding ?? NO_BINDING;

const pressBindings = (core: CoreBindings): PressBinding[] => {
  const onKeyboard = core.confirm.type === 'keyboard';
  const extra = onKeyboard
    ? [...KEYBOARD_PRESSES.map(([press, button]): PressBinding => [press, keyOf(button)]), ...KEYBOARD_TRIGGERS]
    : PAD_PRESSES;
  return [...CORE_PRESSES.map(([press, verb]): PressBinding => [press, core[verb]]), ...extra];
};

export { pressBindings };
