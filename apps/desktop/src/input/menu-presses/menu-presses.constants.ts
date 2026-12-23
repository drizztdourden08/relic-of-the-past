/* @layer renderer-lib @kind constants */
import { SDL_AXIS, SDL_BUTTON } from '@rotp/game-data';
import type { HudMenuPress } from '@rotp/hud';
import type { InputBinding, SnesButton } from '@rotp/game-data';
import type { CoreVerb } from '@rotp/input-mapping';

const NO_BINDING: InputBinding = { type: 'none' };

const CORE_PRESSES: readonly (readonly [HudMenuPress, CoreVerb])[] = [
  ['up', 'up'], ['down', 'down'], ['left', 'left'], ['right', 'right'],
  ['confirm', 'confirm'], ['cancel', 'cancel'], ['pause', 'pause'], ['map', 'map'],
  ['shoulder-left', 'prevScreen'], ['shoulder-right', 'nextScreen'],
];

const PAD_PRESSES: readonly (readonly [HudMenuPress, InputBinding])[] = [
  ['face-top', { type: 'gamepad-button', index: SDL_BUTTON.NORTH, label: 'North' }],
  ['face-left', { type: 'gamepad-button', index: SDL_BUTTON.WEST, label: 'West' }],
  ['trigger-left', { type: 'gamepad-axis', axisIndex: SDL_AXIS.LEFT_TRIGGER, direction: '+', label: 'Left trigger' }],
  ['trigger-right', { type: 'gamepad-axis', axisIndex: SDL_AXIS.RIGHT_TRIGGER, direction: '+', label: 'Right trigger' }],
];

const KEYBOARD_PRESSES: readonly (readonly [HudMenuPress, SnesButton])[] = [['face-top', 'X'], ['face-left', 'Y']];

const KEYBOARD_TRIGGERS: readonly (readonly [HudMenuPress, InputBinding])[] = [
  ['trigger-left', { type: 'keyboard', code: 'KeyZ', label: 'Z' }],
  ['trigger-right', { type: 'keyboard', code: 'KeyC', label: 'C' }],
];

const MOVE_PRESSES: readonly HudMenuPress[] = ['up', 'down', 'left', 'right'];

const FIXED_PRESSES: readonly HudMenuPress[] = [...MOVE_PRESSES, 'pause'];

export {
  CORE_PRESSES, FIXED_PRESSES, KEYBOARD_PRESSES, KEYBOARD_TRIGGERS, MOVE_PRESSES, NO_BINDING, PAD_PRESSES,
};
