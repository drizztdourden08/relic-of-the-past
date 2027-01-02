/* @layer bridge-wasm @kind logic */
import { airWays } from '../../air-ways';
import { lightSwitches } from '../../light-switches';
import { DEGREES } from './renderer.constants';
import { irisShare } from './iris-share';
import { swayShare } from './sway-share';
import { wetInputs } from '../../hd-weather/door-passes';
import { landFeet } from '../../season-snow/snow-now';
import { windNow } from '../../wind-now';
import type { Layer } from '../gl-passes';
import { airOf } from './air-of';
import { besideInputs } from './beside-inputs';
import { castList } from './cast-list';
import { castLights } from './cast-lights';
import { colorOf } from './color-of';
import { drawnOf } from './drawn-of';
import { flashVectors } from './flash-vectors';
import type { Renderer } from './renderer-state.type';
import type { LightFrame, PictureLight, SceneSlot, ShownPlace } from './renderer.type';

const textureOf = (layer: Layer | null, other: WebGLTexture): WebGLTexture => layer?.texture ?? other;

const layerTextures = ({ picture, mask, layers: { casts, tints, live, paint, relief, sky } }: Renderer, { textures, layers, baked }: SceneSlot): Record<string, WebGLTexture> => {
  const { flash, lamps, shade } = layers, light = baked.seam ? layers.seam : layers.light;
  if (!light || !lamps || !shade || !casts || !live) return {};
  return {
    u_picture: picture, u_mask: mask, u_surface: (baked.seam ? layers.shape?.texture : null) ?? textures.surface, u_marks: textures.marksAndLand,
    u_light: light.texture, u_lamps: lamps.texture, u_shade: shade.texture, u_casts: casts.texture, u_live: live.texture,
    u_paint: textureOf(paint, picture), u_relief: textureOf(relief, picture), u_sky: textureOf(sky, picture),
    u_flashLight: textureOf(flash, picture), u_tint: textureOf(tints, picture),
  };
};

const pictureInputs = (renderer: Renderer, frame: LightFrame, part: ShownPlace, { sun, mood, hasGround, hasSky, flash }: PictureLight) => {
  const { slot, scene, place, isGone } = part, { view, time, strength } = frame;
  const angle = (mood.sun.rayDirection ?? mood.sun.direction) * DEGREES;
  const { colors } = mood, air = airOf(mood), beside = besideInputs(frame), wet = wetInputs(time), { crown, sky, more } = airWays.at(time);
  return {
    textures: layerTextures(renderer, slot),
    floats: { u_time: time / 1000, u_sway: swayShare(frame), u_strength: strength, u_dusk: colors.drain, u_isGone: isGone ? 1 : 0, u_isIris: irisShare(frame), u_landFeet: landFeet(time), u_windMore: more, ...wet.floats },
    vectors: {
      ...wet.vectors, ...windNow.uniforms(), u_crownWay: crown, u_skyWay: sky,
      u_doors: [hasGround ? 1 : 0, hasSky ? 1 : 0], ...flashVectors(flash),
      u_parts: [lightSwitches.sunShadows ? 1 : 0, lightSwitches.feetLine ? 1 : 0, frame.isClean ? 1 : 0],
      u_from: frame.pictureBox ?? [0, 0, view.width, view.height],
      u_drawn: drawnOf(frame),
      u_view: [place.left, place.top], u_home: place.home, u_frame: [view.width, view.height], u_size: [scene.width, scene.height],
      u_rayWay: [-Math.sin(angle), Math.cos(angle)], u_sun: sun.vector, u_sunColor: colorOf(mood.sun.color, mood.sun.strength), u_shadeColor: colorOf(colors.shade, colors.shadeStrength),
      u_grade: [colors.saturation, colors.contrast, colors.exposure, colors.vignette],
      u_air: [air.shafts, air.clouds, air.depth, beside.isDrawn], u_circle: beside.circle, u_more: [mood.lamps, air.sparkle, air.bloom, air.dust],
    },
    lists: { ...wet.lists, u_cast: castList(place), u_castLight: castLights(part, frame.lights) },
  };
};

export { pictureInputs };
