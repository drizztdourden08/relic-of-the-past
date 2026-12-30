/* @layer bridge-wasm @kind logic */
import { wetFloats } from '../../hd-weather/door-passes';
import type { Layer } from '../gl-passes';
import { castList } from './cast-list';
import { castLights } from './cast-lights';
import { colorOf } from './color-of';
import { duskOf } from './dusk-of';
import { flashVectors } from './flash-vectors';
import type { Renderer } from './renderer-state.type';
import type { LightFrame, PictureLight, SceneSlot, ShownPlace } from './renderer.type';

const textureOf = (layer: Layer | null, other: WebGLTexture): WebGLTexture => layer?.texture ?? other;

const layerTextures = ({ picture, mask, layers: { casts, live, paint, relief, sky } }: Renderer, { textures, layers }: SceneSlot): Record<string, WebGLTexture> => {
  const { light, flash, lamps, shade, tint } = layers;
  if (!light || !lamps || !shade || !casts || !live) return {};
  return {
    u_picture: picture, u_mask: mask, u_surface: textures.surface, u_marks: textures.marks,
    u_light: light.texture, u_lamps: lamps.texture, u_shade: shade.texture, u_casts: casts.texture, u_live: live.texture,
    u_paint: textureOf(paint, picture), u_relief: textureOf(relief, picture), u_sky: textureOf(sky, picture),
    u_flashLight: textureOf(flash, picture), u_tint: textureOf(tint, picture),
  };
};

const pictureInputs = (renderer: Renderer, frame: LightFrame, { slot, scene, place }: ShownPlace, { sun, mood, hasGround, hasSky, flash }: PictureLight) => {
  const { view, time, strength } = frame;
  const { colors, air } = mood;
  return {
    textures: layerTextures(renderer, slot),
    floats: { u_time: time / 1000, u_strength: strength, u_hasTint: slot.scene?.tint ? 1 : 0, u_dusk: duskOf(mood), ...wetFloats(time) },
    vectors: {
      u_doors: [hasGround ? 1 : 0, hasSky ? 1 : 0], ...flashVectors(flash),
      u_from: frame.pictureBox ?? [0, 0, view.width, view.height],
      u_drawn: frame.drawnBox ?? [0, 0, view.width, view.height],
      u_view: [place.left, place.top], u_home: place.home, u_frame: [view.width, view.height], u_size: [scene.width, scene.height],
      u_sun: sun.vector, u_sunColor: colorOf(mood.sun.color, mood.sun.strength), u_shadeColor: colorOf(colors.shade, colors.shadeStrength),
      u_grade: [colors.saturation, colors.contrast, colors.exposure, colors.vignette],
      u_air: [air.shafts, air.clouds, air.depth, 0], u_more: [mood.lamps, air.sparkle, air.bloom, air.dust],
    },
    lists: { u_cast: castList(place), u_castLight: castLights({ slot, scene, place }, frame.lights) },
  };
};

export { pictureInputs };
