/* @layer bridge-wasm @kind logic */
import { fitFineLayer, fitLayer } from '../gl-passes';
import type { Rect } from '../joined-land';
import { partOf } from './part-of';
import { BEYOND_PX, LIGHT_SCALE, SOFTEN_REACH } from './renderer.constants';
import type { Renderer } from './renderer-state.type';
import type { SceneSlot, SunLight } from './renderer.type';

const runSky = ({ gl, passes, quality }: Renderer, { scene, textures, layers }: SceneSlot, sun: SunLight, { into, part }: { into: 'light' | 'flash'; part?: Rect }): void => {
  if (!scene) return;
  const { width, height } = scene, scale = LIGHT_SCALE[quality], box = [0, 0, width, height] as const;
  const raw = layers.raw = fitLayer(gl, layers.raw, width * scale, height * scale);
  const target = layers[into] = fitLayer(gl, layers[into], width * scale, height * scale);
  passes.sun.run({
    target: raw, box, scissor: partOf(part, raw, scene, SOFTEN_REACH),
    textures: { u_surface: textures.surface, u_plan: textures.plan },
    vectors: { u_size: [width, height], u_sun: sun.flat }, floats: { u_softness: sun.softness, u_highest: scene.highest, u_beyond: scene.land ? BEYOND_PX : 0, u_tellsRoof: scene.land ? 0 : 1 },
  });
  passes.soften.run({
    target, box, scissor: partOf(part, target, scene),
    textures: { u_source: raw.texture, u_surface: textures.surface }, vectors: { u_size: [width, height] },
  });
  if (into === 'flash') return;
  layers.shade = fitFineLayer(gl, layers.shade, width, height);
  passes.shade.run({
    target: layers.shade, box, scissor: partOf(part, layers.shade, scene),
    textures: { u_plan: textures.plan }, vectors: { u_size: [width, height], u_sun: sun.flat },
  });
  if (!scene.tint) return;
  layers.tint = fitLayer(gl, layers.tint, width / 2, height / 2);
  passes.tint.run({
    target: layers.tint, box, scissor: partOf(part, layers.tint, scene),
    textures: { u_plan: textures.plan, u_tint: textures.tint }, vectors: { u_size: [width, height], u_sun: sun.flat },
  });
};

export { runSky };
