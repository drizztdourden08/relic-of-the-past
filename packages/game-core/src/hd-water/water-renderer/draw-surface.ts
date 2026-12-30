/* @layer bridge-wasm @kind logic */
import { entriesTexture } from './entries-texture';
import { numberTexture } from '../water-field';
import { fieldOf } from './field-of';
import { paletteTexture } from './palette-texture';
import { ripplesOf } from './ripples-of';
import { waterTones } from './water-tones';
import { NO_GLOW, NO_SHIFT } from './water-renderer.constants';
import type { SurfaceDraw, WaterGl } from './water-renderer.type';

const drawSurface = (water: WaterGl, { scene, pass, target, picture, mask, isScreen, strength, glow = NO_GLOW }: SurfaceDraw): void => {
  const { width, height } = scene.mask;
  const fields = scene.places.map(({ ground }) => fieldOf(water, ground));
  const { palette, entries, brightness, veilShare, veilShift } = scene.colors;
  entriesTexture(water.gl, { data: entries, width, height }, water.entries);
  paletteTexture(water.gl, palette, water.palette);
  numberTexture(water.gl, scene.life.stamps, water.stamps);
  const ripples = water.effects === 'all' ? ripplesOf(water, scene, fields[0]) : null, hasMirror = water.effects === 'plain' ? 0 : 1;
  for (const [at, field] of fields.entries()) {
    const place = scene.places[at];
    if (!place) continue;
    const { home, isRoom, ground } = place, isVeil = ground.plane === 'veil';
    const shift = isVeil ? veilShift : NO_SHIFT;
    pass.run({
      target, isFlipped: isScreen, box: [0, 0, width, height],
      textures: {
        u_picture: picture, u_mask: mask, u_entries: water.entries, u_palette: water.palette,
        u_kinds: field.kinds, u_field: field.layer.texture, u_open: field.open, u_mirror: field.mirror.texture, u_stamps: water.stamps,
        u_ripples: ripples ?? picture,
      },
      floats: {
        u_time: scene.time / 1000, u_zoom: target.width / width, u_bright: brightness, u_strength: strength,
        u_isFirst: isScreen && at === 0 ? 1 : 0, u_room: isRoom ? 1 : 0, u_veil: isVeil ? 1 : 0, u_mixed: veilShare,
        u_hasRipples: ripples ? 1 : 0, u_hasMirror: hasMirror,
      },
      vectors: {
        u_view: [scene.left - home[0] + shift[0], scene.top - home[1] + shift[1]], u_home: home, u_flow: ground.flow,
        u_moon: glow.moon, u_frame: [width, height], u_size: [field.width, field.height],
      },
      lists: { u_tones: waterTones(palette, ground.kinds.tones), u_bodies: scene.life.bodies, u_outlines: scene.life.outlines, u_whirls: scene.life.whirls, u_lights: glow.lights },
    });
  }
};

export { drawSurface };
