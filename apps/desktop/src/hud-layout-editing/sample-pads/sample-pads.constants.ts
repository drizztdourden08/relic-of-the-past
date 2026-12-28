/* @layer renderer-components @kind constants */
import { GAMECUBE_FAMILY } from '@drizztdourden08/brock-input';
import type { DeviceFamily } from '@rotp/game-data';
import type { HudControllerKind } from '@rotp/hud';
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';

const OWN_CONTROLLER = 'own';

const PAD_LABELS: Readonly<Record<HudControllerKind, MessageKey>> = {
  snes: 'hud-editor:controller.snes',
  xbox: 'hud-editor:controller.xbox',
  playstation: 'hud-editor:controller.playstation',
  'switch-pro': 'hud-editor:controller.switch-pro',
  joycon: 'hud-editor:controller.joycon',
  gamecube: 'hud-editor:controller.gamecube',
  'switch-2': 'hud-editor:controller.switch-2',
  generic: 'hud-editor:controller.generic',
  keyboard: 'hud-editor:controller.keyboard',
  touch: 'hud-editor:controller.touch',
};

const FAMILY_OF_KIND: Readonly<Record<HudControllerKind, DeviceFamily>> = {
  snes: 'nintendo',
  xbox: 'xbox',
  playstation: 'playstation',
  'switch-pro': 'nintendo',
  joycon: 'nintendo',
  gamecube: 'nintendo',
  'switch-2': 'nintendo',
  generic: 'generic',
  keyboard: 'keyboard',
  touch: 'nintendo',
};

const FACE: readonly string[] = ['NORTH', 'WEST', 'EAST', 'SOUTH'];
const DPAD: readonly string[] = ['DPAD_UP', 'DPAD_LEFT', 'DPAD_RIGHT', 'DPAD_DOWN'];
const TRIGGERS: readonly string[] = ['LEFT_TRIGGER', 'RIGHT_TRIGGER'];
const FULL_PAD: readonly string[] = [...FACE, ...DPAD, 'LEFT_SHOULDER', 'RIGHT_SHOULDER', ...TRIGGERS];

const SLOTS_OF_KIND: Readonly<Partial<Record<HudControllerKind, readonly string[]>>> = {
  snes: [...FACE, 'LEFT_SHOULDER', 'RIGHT_SHOULDER'],
  gamecube: [...FACE, ...DPAD, 'RIGHT_SHOULDER', ...TRIGGERS],
  'switch-2': [...FULL_PAD, 'LEFT_PADDLE1', 'RIGHT_PADDLE1'],
};

const GAMECUBE_ICONS: Readonly<Partial<Record<string, string>>> = {
  ...GAMECUBE_FAMILY.axisIcons, ...GAMECUBE_FAMILY.buttonIcons,
};

export { FAMILY_OF_KIND, FULL_PAD, GAMECUBE_ICONS, OWN_CONTROLLER, PAD_LABELS, SLOTS_OF_KIND };
