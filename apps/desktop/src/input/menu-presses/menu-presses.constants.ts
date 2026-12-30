/* @layer renderer-lib @kind constants */
import type { HudControllerKind, HudMenuPress } from '@rotp/hud';
import type { InputBinding } from '@rotp/game-data';
import type { CoreVerb, ExtraVerb } from '@rotp/input-mapping';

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

const RIGHT_STICK_Y = 3;

const STICK_REST = 0.25;

const HOLD_MS = 400;

const NO_STICK_PRESS: ReadonlySet<HudControllerKind> = new Set<HudControllerKind>(['gamecube', 'snes']);

export {
  CORE_PRESSES, EXTRA_PRESSES, FIXED_PRESSES, HOLD_MS, NO_BINDING, NO_STICK_PRESS, RIGHT_STICK_Y, SIDE_PRESSES, STICK_REST, TRIGGER_POSITIONS,
};
