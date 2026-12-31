/* @layer bridge-wasm @kind logic */
import { fitFineLayer, fitLayer } from '../gl-passes';
import { BEYOND_PX, LIGHT_SCALE } from './renderer.constants';
import type { Renderer } from './renderer-state.type';
import type { SceneSlot, SunLight } from './renderer.type';

const bakeSky = ({ gl, passes, quality }: Renderer, slot: SceneSlot, sun: SunLight, into: 'light' | 'flash'): boolean => {
  const { scene, textures, layers, baked } = slot;
  const key = [...sun.flat, sun.softness, quality].join();
  if (!scene || baked[into] === key) return false;
  const { width, height } = scene;
  const scale = LIGHT_SCALE[quality];
  const raw = layers.raw = fitLayer(gl, layers.raw, width * scale, height * scale);
  const target = layers[into] = fitLayer(gl, layers[into], width * scale, height * scale);
  const box = [0, 0, width, height] as const;
  passes.sun.run({
    target: raw, box,
    textures: { u_surface: textures.surface, u_plan: textures.plan },
    vectors: { u_size: [width, height], u_sun: sun.flat }, floats: { u_softness: sun.softness, u_highest: scene.highest, u_beyond: scene.land ? BEYOND_PX : 0, u_tellsRoof: scene.land ? 0 : 1 },
  });
  passes.soften.run({
    target, box,
    textures: { u_source: raw.texture, u_surface: textures.surface }, vectors: { u_size: [width, height] },
  });
  baked[into] = key;
  if (into === 'flash') return true;
  layers.shade = fitFineLayer(gl, layers.shade, width, height);
  passes.shade.run({
    target: layers.shade, box,
    textures: { u_plan: textures.plan }, vectors: { u_size: [width, height], u_sun: sun.flat },
  });
  if (!scene.tint) return true;
  layers.tint = fitLayer(gl, layers.tint, width / 2, height / 2);
  passes.tint.run({
    target: layers.tint, box,
    textures: { u_plan: textures.plan, u_tint: textures.tint }, vectors: { u_size: [width, height], u_sun: sun.flat },
  });
  return true;
};

export { bakeSky };
