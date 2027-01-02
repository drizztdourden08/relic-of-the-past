/* @layer bridge-wasm @kind logic */
import { airWays } from '../../air-ways';
import { seasonTint } from './season-tint';
import type { SurfaceDraw, SurfaceInputs, SurfacePart, WaterGl } from './water-renderer.type';
import { NO_GLOW, NO_SHIFT } from './water-renderer.constants';
import { waterTones } from './water-tones';

const share = (isOn: boolean): number => (isOn ? 1 : 0);

const surfaceInputs = (water: WaterGl, draw: SurfaceDraw, { place, field, ripples, isFirst }: SurfacePart): SurfaceInputs => {
  const { scene, target, picture, mask, strength, isScreen, glow = NO_GLOW } = draw, { home, isRoom, ground } = place, { life, colors, shown } = scene;
  const { width, height } = scene.mask, isVeil = ground.plane === 'veil', shift = isVeil ? colors.veilShift : NO_SHIFT;
  return {
    textures: {
      u_picture: picture, u_mask: mask, u_entries: water.entries, u_palette: water.palette, u_stamps: water.stamps, u_ripples: ripples ?? picture,
      u_kinds: field.kinds, u_field: field.layer.texture, u_open: field.open, u_mirror: field.mirror.texture, u_falls: field.falls.texture, u_things: field.things,
    },
    floats: {
      u_time: scene.time / 1000, u_zoom: target.width / width, u_bright: colors.brightness, u_strength: strength, u_mixed: colors.veilShare,
      u_isFirst: share(isFirst), u_isScreen: share(isScreen), u_goesOn: share(scene.goesOn), u_room: share(isRoom), u_veil: share(isVeil), u_hasRipples: share(ripples !== null), u_hasMirror: share(water.effects !== 'plain'),
      u_still: share(shown.hasStill), u_falling: share(shown.hasFalls),
    },
    vectors: {
      u_view: [scene.left - home[0] + shift[0], scene.top - home[1] + shift[1]], u_home: home, u_flow: ground.flow, u_skyWay: airWays.at(scene.time).sky,
      u_footDrops: life.footDrops, u_moon: glow.moon, u_season: seasonTint(), u_frame: [width, height], u_drawn: scene.drawnBox, u_size: [field.width, field.height],
    },
    lists: {
      u_tones: waterTones(colors.palette, ground.kinds.tones), u_bodies: life.bodies, u_outlines: life.outlines, u_whirls: life.whirls, u_lights: glow.lights,
    },
  };
};

export { surfaceInputs };
