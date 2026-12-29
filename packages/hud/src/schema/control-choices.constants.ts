/* @layer shared-hud @kind constants */
import { choicesOf } from './choices-of';
import type { HudControlsArrange, HudControlsGroup, HudControlsHide, HudControlsSpec, HudMapSight } from '../types';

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

const HUD_MAP_SIGHTS = choicesOf<HudMapSight>({
  around: { key: 'hud:schema.map.view.around' },
  floor: { key: 'hud:schema.map.view.floor' },
  world: { key: 'hud:schema.map.view.world' },
});

export { HUD_CONTROL_ALIGNS, HUD_CONTROL_ARRANGES, HUD_CONTROL_GROUPS, HUD_CONTROL_HIDES, HUD_MAP_SIGHTS };
