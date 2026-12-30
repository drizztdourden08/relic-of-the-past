/* @layer shared-hud @kind constants */
import { choicesOf } from './choices-of';
import type { HudClockLook, HudControlsArrange, HudControlsGroup, HudControlsHide, HudControlsSpec, HudMapSight, HudMapSignName } from '../types';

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

const HUD_MAP_SIGNS = choicesOf<HudMapSignName>({
  door: { key: 'hud:schema.map.sign.door' },
  'way-in': { key: 'hud:schema.map.sign.way-in' },
  hole: { key: 'hud:schema.map.sign.hole' },
  warp: { key: 'hud:schema.map.sign.warp' },
  stairs: { key: 'hud:schema.map.sign.stairs' },
  chest: { key: 'hud:schema.map.sign.chest' },
  'chest-open': { key: 'hud:schema.map.sign.chest-open' },
  'big-chest': { key: 'hud:schema.map.sign.big-chest' },
  'big-chest-open': { key: 'hud:schema.map.sign.big-chest-open' },
  'small-key-door': { key: 'hud:schema.map.sign.small-key-door' },
  'big-key-door': { key: 'hud:schema.map.sign.big-key-door' },
  boss: { key: 'hud:schema.map.sign.boss' },
});

const HUD_CLOCK_LOOKS = choicesOf<HudClockLook>({
  sky: { key: 'hud:schema.clock.look.sky' },
  disc: { key: 'hud:schema.clock.look.disc' },
  dial: { key: 'hud:schema.clock.look.dial' },
});

export {
  HUD_CLOCK_LOOKS, HUD_CONTROL_ALIGNS, HUD_CONTROL_ARRANGES, HUD_CONTROL_GROUPS, HUD_CONTROL_HIDES, HUD_MAP_SIGHTS, HUD_MAP_SIGNS,
};
