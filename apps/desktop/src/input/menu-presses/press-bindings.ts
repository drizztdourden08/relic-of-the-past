/* @layer renderer-lib @kind logic */
import { extraVerbBinding, KEYBOARD_DEFAULT } from '@rotp/input-mapping';
import { CORE_PRESSES, KEYBOARD_PRESSES, NO_BINDING, PAD_PRESSES, TRIGGER_PRESSES } from './menu-presses.constants';
import type { ExtraVerbUse } from '@rotp/input-mapping';
import type { InputBinding, SnesButton } from '@rotp/game-data';
import type { HudMenuPress } from '@rotp/hud';

type PressBinding = readonly [HudMenuPress, InputBinding];

const keyOf = (button: SnesButton): InputBinding =>
  KEYBOARD_DEFAULT.defaultMappings.find(mapping => mapping.snesButton === button)?.binding ?? NO_BINDING;

const pressBindings = (use: ExtraVerbUse): PressBinding[] => {
  const { core } = use.bindings;
  const onKeyboard = core.confirm.type === 'keyboard';
  const faces = onKeyboard
    ? KEYBOARD_PRESSES.map(([press, button]): PressBinding => [press, keyOf(button)])
    : PAD_PRESSES;
  return [
    ...CORE_PRESSES.map(([press, verb]): PressBinding => [press, core[verb]]),
    ...faces,
    ...TRIGGER_PRESSES.map(([press, verb]): PressBinding => [press, extraVerbBinding(verb, use) ?? NO_BINDING]),
  ];
};

export { pressBindings };
