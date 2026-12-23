/* @layer shared-input @kind constants */
import { SDL_AXIS, SDL_BUTTON } from '@rotp/game-data';
import type { InputBinding } from '@rotp/game-data';
import type { ExtraVerb } from '../default-modern-bindings/default-modern-bindings.type';

const PAD_EXTRA_VERBS: Record<ExtraVerb, InputBinding> = {
  quickMenu: { type: 'gamepad-button', index: SDL_BUTTON.RIGHT_STICK },
  triggerLeft: { type: 'gamepad-axis', axisIndex: SDL_AXIS.LEFT_TRIGGER, direction: '+', label: 'Left trigger' },
  triggerRight: { type: 'gamepad-axis', axisIndex: SDL_AXIS.RIGHT_TRIGGER, direction: '+', label: 'Right trigger' },
  faceTop: { type: 'gamepad-button', index: SDL_BUTTON.NORTH, label: 'North' },
  faceLeft: { type: 'gamepad-button', index: SDL_BUTTON.WEST, label: 'West' },
  quickUp: { type: 'gamepad-axis', axisIndex: SDL_AXIS.RIGHT_Y, direction: '-', label: 'Right stick up' },
  quickDown: { type: 'gamepad-axis', axisIndex: SDL_AXIS.RIGHT_Y, direction: '+', label: 'Right stick down' },
  quickLeft: { type: 'gamepad-axis', axisIndex: SDL_AXIS.RIGHT_X, direction: '-', label: 'Right stick left' },
  quickRight: { type: 'gamepad-axis', axisIndex: SDL_AXIS.RIGHT_X, direction: '+', label: 'Right stick right' },
};

const KEYBOARD_EXTRA_VERBS: Record<ExtraVerb, InputBinding> = {
  quickMenu: { type: 'keyboard', code: 'KeyF', label: 'F' },
  triggerLeft: { type: 'keyboard', code: 'KeyZ', label: 'Z' },
  triggerRight: { type: 'keyboard', code: 'KeyC', label: 'C' },
  faceTop: { type: 'keyboard', code: 'KeyR', label: 'R' },
  faceLeft: { type: 'keyboard', code: 'KeyX', label: 'X' },
  quickUp: { type: 'none' },
  quickDown: { type: 'none' },
  quickLeft: { type: 'none' },
  quickRight: { type: 'none' },
};

export { KEYBOARD_EXTRA_VERBS, PAD_EXTRA_VERBS };
