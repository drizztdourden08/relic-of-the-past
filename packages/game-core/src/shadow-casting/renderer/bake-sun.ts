/* @layer bridge-wasm @kind logic */
import { fitLayer } from '../gl-passes';
import { LIGHT_SCALE } from './renderer.constants';
import type { Renderer } from './renderer-state.type';
import type { SceneSlot, SunLight } from './renderer.type';

const bakeSun = ({ gl, passes, quality }: Renderer, slot: SceneSlot, sun: SunLight): void => {
  const { scene, textures, layers, baked } = slot;
  const key = [...sun.flat, sun.softness, quality].join();
  if (!scene || baked.sun === key) return;
  const { width, height } = scene;
  const scale = LIGHT_SCALE[quality];
  const raw = layers.raw = fitLayer(gl, layers.raw, width * scale, height * scale);
  layers.light = fitLayer(gl, layers.light, width * scale, height * scale);
  layers.shade = fitLayer(gl, layers.shade, width, height);
  const box = [0, 0, width, height] as const;
  passes.sun.run({
    target: raw, box,
    textures: { u_surface: textures.surface, u_plan: textures.plan },
    vectors: { u_size: [width, height], u_sun: sun.flat }, floats: { u_softness: sun.softness },
  });
  passes.soften.run({
    target: layers.light, box,
    textures: { u_source: raw.texture, u_surface: textures.surface }, vectors: { u_size: [width, height] },
  });
  passes.shade.run({
    target: layers.shade, box,
    textures: { u_plan: textures.plan }, vectors: { u_size: [width, height], u_sun: sun.flat },
  });
  baked.sun = key;
};

export { bakeSun };
