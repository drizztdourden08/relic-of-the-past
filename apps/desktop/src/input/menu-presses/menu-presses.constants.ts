/* @layer renderer-lib @kind constants */
import { SDL_BUTTON } from '@rotp/game-data';
import type { HudMenuPress } from '@rotp/hud';
import type { InputBinding, SnesButton } from '@rotp/game-data';
import type { CoreVerb, ExtraVerb } from '@rotp/input-mapping';

const NO_BINDING: InputBinding = { type: 'none' };

const CORE_PRESSES: readonly (readonly [HudMenuPress, CoreVerb])[] = [
  ['up', 'up'], ['down', 'down'], ['left', 'left'], ['right', 'right'],
  ['confirm', 'confirm'], ['cancel', 'cancel'], ['pause', 'pause'], ['map', 'map'],
  ['shoulder-left', 'prevScreen'], ['shoulder-right', 'nextScreen'],
];

const PAD_PRESSES: readonly (readonly [HudMenuPress, InputBinding])[] = [
  ['face-top', { type: 'gamepad-button', index: SDL_BUTTON.NORTH, label: 'North' }],
  ['face-left', { type: 'gamepad-button', index: SDL_BUTTON.WEST, label: 'West' }],
];

const KEYBOARD_PRESSES: readonly (readonly [HudMenuPress, SnesButton])[] = [['face-top', 'X'], ['face-left', 'Y']];

const TRIGGER_PRESSES: readonly (readonly [HudMenuPress, ExtraVerb])[] = [
  ['trigger-left', 'triggerLeft'], ['trigger-right', 'triggerRight'],
];

const MOVE_PRESSES: readonly HudMenuPress[] = ['up', 'down', 'left', 'right'];

const FIXED_PRESSES: readonly HudMenuPress[] = [...MOVE_PRESSES, 'pause'];

export {
  CORE_PRESSES, FIXED_PRESSES, KEYBOARD_PRESSES, MOVE_PRESSES, NO_BINDING, PAD_PRESSES, TRIGGER_PRESSES,
};
