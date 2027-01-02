/* @layer bridge-wasm @kind logic */
import type { GroundGl, GroundScene, PictureSize, ShownBake } from './ground-renderer.type';
import { runSpikes } from './run-spikes';

const drawSpikes = (ground: GroundGl, scene: GroundScene, size: PictureSize, bakes: readonly ShownBake[]): void => {
  const { gl } = ground, { left, top } = scene;
  if (!scene.spikes) return;
  const { beat, lamps } = scene.spikes;
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  for (const { key, home, bake } of bakes) if (bake.hasSpikes) runSpikes(ground, scene, size, { bake, beat, view: [left - home[0], top - home[1]], lamps: lamps.get(key) ?? [] });
  gl.disable(gl.BLEND);
};

export { drawSpikes };
