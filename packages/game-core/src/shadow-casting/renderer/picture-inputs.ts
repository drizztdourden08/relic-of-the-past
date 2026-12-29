/* @layer bridge-wasm @kind logic */
import { colorOf } from './color-of';
import { CAST_LIMIT } from './renderer.constants';
import type { LightFrame, LitPlace, Renderer, SceneSlot, ShownPlace, SunLight } from './renderer.type';

const castList = ({ casts }: LitPlace): Float32Array => {
  const list = new Float32Array((CAST_LIMIT + 1) * 4);
  for (const { number, x, foot, ground, halfWidth } of casts) list.set([x, foot, ground, halfWidth], number * 4);
  return list;
};

const layerTextures = ({ picture, mask, layers: { casts } }: Renderer, { textures, layers }: SceneSlot): Record<string, WebGLTexture> => {
  const { light, lamps, shade } = layers;
  if (!light || !lamps || !shade || !casts) return {};
  return {
    u_picture: picture, u_mask: mask, u_surface: textures.surface, u_marks: textures.marks,
    u_light: light.texture, u_lamps: lamps.texture, u_shade: shade.texture, u_casts: casts.texture,
  };
};

const pictureInputs = (renderer: Renderer, frame: LightFrame, { slot, scene, place }: ShownPlace, sun: SunLight) => {
  const { view, mood, time, strength } = frame;
  const { colors, air } = mood;
  return {
    textures: layerTextures(renderer, slot),
    floats: { u_time: time / 1000, u_strength: strength },
    vectors: {
      u_from: frame.pictureBox ?? [0, 0, view.width, view.height],
      u_drawn: frame.drawnBox ?? [0, 0, view.width, view.height],
      u_view: [place.left, place.top], u_home: place.home, u_frame: [view.width, view.height], u_size: [scene.width, scene.height],
      u_sun: sun.vector, u_sunColor: colorOf(mood.sun.color, mood.sun.strength), u_shadeColor: colorOf(colors.shade, colors.shadeStrength),
      u_grade: [colors.saturation, colors.contrast, colors.exposure, colors.vignette],
      u_air: [air.shafts, air.clouds, air.depth, air.rim], u_more: [mood.lamps, air.sparkle, air.bloom, air.dust],
    },
    lists: { u_cast: castList(place) },
  };
};

export { pictureInputs };
