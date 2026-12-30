/* @layer bridge-wasm @kind logic */
import { numberTexture } from '../water-field';
import { fieldOf } from './field-of';
import { waterTones } from './water-tones';
import type { SurfaceDraw, WaterGl } from './water-renderer.type';

const drawSurface = (water: WaterGl, { scene, pass, target, picture, mask, isScreen, strength }: SurfaceDraw): void => {
  const { width, height } = scene.mask;
  const fields = scene.places.map(({ ground }) => fieldOf(water, ground));
  numberTexture(water.gl, { data: scene.colors.entries, width, height }, water.entries);
  const tones = waterTones(scene.colors.palette);
  for (const [at, field] of fields.entries()) {
    const home = scene.places[at]?.home ?? [0, 0];
    pass.run({
      target, isFlipped: isScreen, box: [0, 0, width, height],
      textures: { u_picture: picture, u_mask: mask, u_entries: water.entries, u_kinds: field.kinds, u_field: field.layer.texture, u_open: field.open },
      floats: {
        u_time: scene.time / 1000, u_zoom: target.width / width, u_bright: scene.colors.brightness, u_strength: strength,
        u_isFirst: isScreen && at === 0 ? 1 : 0,
      },
      vectors: { u_view: [scene.left - home[0], scene.top - home[1]], u_home: home, u_frame: [width, height], u_size: [field.width, field.height] },
      lists: { u_tones: tones },
    });
  }
};

export { drawSurface };
