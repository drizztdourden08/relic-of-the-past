/* @layer shared-hud @kind data */
import gamecubeJson from '../../../data/controllers/gamecube.json';
import genericJson from '../../../data/controllers/generic.json';
import joyconJson from '../../../data/controllers/joycon.json';
import keyboardJson from '../../../data/controllers/keyboard.json';
import playstationJson from '../../../data/controllers/playstation.json';
import snesJson from '../../../data/controllers/snes.json';
import switch2Json from '../../../data/controllers/switch-2.json';
import switchProJson from '../../../data/controllers/switch-pro.json';
import touchJson from '../../../data/controllers/touch.json';
import xboxJson from '../../../data/controllers/xbox.json';
import type { HudControllerKind, HudControllerMap, HudControls } from '../../types/hud-controls';

const CONTROLLER_MAPS: Readonly<Record<HudControllerKind, HudControllerMap>> = {
  snes: snesJson,
  xbox: xboxJson,
  playstation: playstationJson,
  'switch-pro': switchProJson,
  joycon: joyconJson,
  gamecube: gamecubeJson,
  'switch-2': switch2Json,
  generic: genericJson,
  keyboard: keyboardJson,
  touch: touchJson,
};

const HUD_CONTROLLER_KINDS: readonly HudControllerKind[] = [
  'snes', 'xbox', 'playstation', 'switch-pro', 'joycon', 'gamecube', 'switch-2', 'generic', 'keyboard', 'touch',
];

const SMALL_PAD: readonly string[] = ['NORTH', 'WEST', 'EAST', 'SOUTH', 'LEFT_SHOULDER', 'RIGHT_SHOULDER'];

const FULL_PAD: readonly string[] = [
  'NORTH', 'WEST', 'EAST', 'SOUTH', 'DPAD_UP', 'DPAD_LEFT', 'DPAD_RIGHT', 'DPAD_DOWN',
  'LEFT_SHOULDER', 'RIGHT_SHOULDER', 'LEFT_TRIGGER', 'RIGHT_TRIGGER',
];

const NO_CONTROLS: HudControls = { kind: 'generic', slots: [] };

export { CONTROLLER_MAPS, FULL_PAD, HUD_CONTROLLER_KINDS, NO_CONTROLS, SMALL_PAD };
