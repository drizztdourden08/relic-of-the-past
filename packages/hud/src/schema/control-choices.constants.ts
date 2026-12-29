/* @layer shared-hud @kind constants */
import { choicesOf } from './choices-of';
import type { HudControllerKind, HudControlsArrange, HudControlsGroup, HudControlsHide, HudControlsSpec } from '../types';

const HUD_CONTROL_GROUPS = choicesOf<HudControlsGroup>({
  face: { key: 'hud:schema.controls.group.face' },
  dpad: { key: 'hud:schema.controls.group.dpad' },
  more: { key: 'hud:schema.controls.group.more' },
});

const HUD_CONTROL_ARRANGES = choicesOf<HudControlsArrange>({
  stack: { key: 'hud:schema.controls.arrange.stack' },
  pad: { key: 'hud:schema.controls.arrange.pad' },
});

const HUD_CONTROL_HIDES = choicesOf<HudControlsHide>({
  none: { key: 'hud:schema.controls.hide.none' },
  more: { key: 'hud:schema.controls.hide.more' },
  all: { key: 'hud:schema.controls.hide.all' },
});

const HUD_CONTROL_ALIGNS = choicesOf<NonNullable<HudControlsSpec['align']>>({
  start: { key: 'hud:schema.controls.align.start' },
  center: { key: 'hud:schema.controls.align.center' },
  end: { key: 'hud:schema.controls.align.end' },
});

const HUD_CONTROLLERS = choicesOf<HudControllerKind>({
  xbox: { key: 'hud-editor:controller.xbox' },
  playstation: { key: 'hud-editor:controller.playstation' },
  snes: { key: 'hud-editor:controller.snes' },
  gamecube: { key: 'hud-editor:controller.gamecube' },
  'switch-pro': { key: 'hud-editor:controller.switch-pro' },
  'switch-2': { key: 'hud-editor:controller.switch-2' },
  joycon: { key: 'hud-editor:controller.joycon' },
  generic: { key: 'hud-editor:controller.generic' },
  keyboard: { key: 'hud-editor:controller.keyboard' },
  touch: { key: 'hud-editor:controller.touch' },
});

export { HUD_CONTROLLERS, HUD_CONTROL_ALIGNS, HUD_CONTROL_ARRANGES, HUD_CONTROL_GROUPS, HUD_CONTROL_HIDES };
