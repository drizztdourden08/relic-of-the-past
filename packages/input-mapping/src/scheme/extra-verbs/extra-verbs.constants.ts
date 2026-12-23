/* @layer shared-input @kind constants */
import { SDL_AXIS, SDL_BUTTON } from '@rotp/game-data';
import type { InputBinding } from '@rotp/game-data';
import type { ExtraVerb } from '../default-modern-bindings/default-modern-bindings.type';

const PAD_EXTRA_VERBS: Record<ExtraVerb, InputBinding> = {
  quickMenu: { type: 'gamepad-button', index: SDL_BUTTON.RIGHT_STICK },
  triggerLeft: { type: 'gamepad-axis', axisIndex: SDL_AXIS.LEFT_TRIGGER, direction: '+', label: 'Left trigger' },
  triggerRight: { type: 'gamepad-axis', axisIndex: SDL_AXIS.RIGHT_TRIGGER, direction: '+', label: 'Right trigger' },
};

const KEYBOARD_EXTRA_VERBS: Record<ExtraVerb, InputBinding> = {
  quickMenu: { type: 'keyboard', code: 'KeyF', label: 'F' },
  triggerLeft: { type: 'keyboard', code: 'KeyZ', label: 'Z' },
  triggerRight: { type: 'keyboard', code: 'KeyC', label: 'C' },
};

const EXTRA_VERBS_BEFORE: Record<ExtraVerb, readonly ExtraVerb[]> = {
  quickMenu: [],
  triggerLeft: ['quickMenu'],
  triggerRight: ['quickMenu', 'triggerLeft'],
};

export { EXTRA_VERBS_BEFORE, KEYBOARD_EXTRA_VERBS, PAD_EXTRA_VERBS };
