/* @layer shared-input @kind constants */
import type { SnesButton, InputBinding } from '@rotp/game-data';
import type { CorePosition, CoreVerb, ExtraVerb } from './default-modern-bindings.type';

const UNBOUND: InputBinding = { type: 'none' };

const DEFAULT_CORE_POSITIONS: Record<CoreVerb, CorePosition> = {
  up: { axis: 'LEFT_Y', direction: '-' },
  down: { axis: 'LEFT_Y', direction: '+' },
  left: { axis: 'LEFT_X', direction: '-' },
  right: { axis: 'LEFT_X', direction: '+' },
  pause: 'START',
  map: 'BACK',
  confirm: 'EAST',
  cancel: 'SOUTH',
  prevScreen: 'LEFT_SHOULDER',
  nextScreen: 'RIGHT_SHOULDER',
};

const KEYBOARD_CORE_SOURCE: Record<CoreVerb, SnesButton> = {
  up: 'Up',
  down: 'Down',
  left: 'Left',
  right: 'Right',
  pause: 'Start',
  map: 'Select',
  confirm: 'A',
  cancel: 'B',
  prevScreen: 'L',
  nextScreen: 'R',
};

const EXTRA_VERB_POSITIONS: Record<ExtraVerb, CorePosition> = {
  quickMenu: 'RIGHT_STICK',
  triggerLeft: { axis: 'LEFT_TRIGGER', direction: '+' },
  triggerRight: { axis: 'RIGHT_TRIGGER', direction: '+' },
  faceTop: 'NORTH',
  faceLeft: 'WEST',
  quickUp: { axis: 'RIGHT_Y', direction: '-' },
  quickDown: { axis: 'RIGHT_Y', direction: '+' },
  quickLeft: { axis: 'RIGHT_X', direction: '-' },
  quickRight: { axis: 'RIGHT_X', direction: '+' },
};

const CORE_VERBS = Object.keys(DEFAULT_CORE_POSITIONS) as CoreVerb[];

const EXTRA_VERBS = Object.keys(EXTRA_VERB_POSITIONS) as ExtraVerb[];

export { CORE_VERBS, DEFAULT_CORE_POSITIONS, EXTRA_VERB_POSITIONS, EXTRA_VERBS, KEYBOARD_CORE_SOURCE, UNBOUND };
