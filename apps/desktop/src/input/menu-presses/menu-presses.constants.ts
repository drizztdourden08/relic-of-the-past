/* @layer renderer-lib @kind constants */
import type { HudControllerKind, HudMenuPress } from '@rotp/hud';
import type { InputBinding } from '@rotp/game-data';
import type { CoreVerb, ExtraVerb } from '@rotp/input-mapping';
import type { StickTilt } from './menu-presses.type';

const NO_BINDING: InputBinding = { type: 'none' };

const CORE_PRESSES: readonly (readonly [HudMenuPress, CoreVerb])[] = [
  ['up', 'up'], ['down', 'down'], ['left', 'left'], ['right', 'right'],
  ['confirm', 'confirm'], ['cancel', 'cancel'], ['pause', 'pause'], ['map', 'map'],
  ['shoulder-left', 'prevScreen'], ['shoulder-right', 'nextScreen'],
];

const EXTRA_PRESSES: readonly (readonly [HudMenuPress, ExtraVerb])[] = [
  ['face-top', 'faceTop'], ['face-left', 'faceLeft'],
  ['trigger-left', 'triggerLeft'], ['trigger-right', 'triggerRight'],
  ['stick-right', 'quickMenu'],
];

const MOVE_PRESSES: readonly HudMenuPress[] = ['up', 'down', 'left', 'right'];

const FIXED_PRESSES: readonly HudMenuPress[] = [...MOVE_PRESSES, 'pause'];

const SIDE_PRESSES: readonly HudMenuPress[] = ['shoulder-left', 'shoulder-right', 'trigger-left', 'trigger-right'];

const TRIGGER_POSITIONS: ReadonlyMap<HudMenuPress, string> = new Map([
  ['trigger-left', 'LEFT_TRIGGER'], ['trigger-right', 'RIGHT_TRIGGER'],
]);

const LOOK_PRESSES: readonly (readonly [HudMenuPress, ExtraVerb, InputBinding])[] = [
  ['look-up', 'quickUp', { type: 'keyboard', code: 'KeyI', label: 'I' }],
  ['look-down', 'quickDown', { type: 'keyboard', code: 'KeyK', label: 'K' }],
  ['look-left', 'quickLeft', { type: 'keyboard', code: 'KeyJ', label: 'J' }],
  ['look-right', 'quickRight', { type: 'keyboard', code: 'KeyL', label: 'L' }],
];

const RIGHT_STICK_X = 2;

const RIGHT_STICK_Y = 3;

const SECOND_STICK = { none: 0, stick: 1, keys: 2 } as const;

const STICK_REST = 0.25;

const NO_TILT: StickTilt = { x: 0, y: 0 };

const HOLD_MS = 400;
const ASSIGNMENT_HOLD_MS = 500;

const NO_STICK_PRESS: ReadonlySet<HudControllerKind> = new Set<HudControllerKind>(['gamecube', 'snes']);

export {
  ASSIGNMENT_HOLD_MS, CORE_PRESSES, EXTRA_PRESSES, FIXED_PRESSES, HOLD_MS, LOOK_PRESSES, MOVE_PRESSES, NO_BINDING, NO_STICK_PRESS, NO_TILT, RIGHT_STICK_X, RIGHT_STICK_Y,
  SECOND_STICK, SIDE_PRESSES, STICK_REST, TRIGGER_POSITIONS,
};
