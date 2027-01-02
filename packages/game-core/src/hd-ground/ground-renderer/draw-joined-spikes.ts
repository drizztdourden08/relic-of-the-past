/* @layer bridge-wasm @kind logic */
import { paletteTexture } from '../../hd-water/water-renderer/palette-texture';
import type { GroundBake } from '../ground-bake';
import type { SpikeLamp } from '../ground-spikes';
import type { JoinedGround } from '../joined-ground';
import type { GroundGl, GroundScene, PictureSize } from './ground-renderer.type';
import { partScissor } from './part-scissor';
import { runSpikes } from './run-spikes';

const drawJoinedSpikes = (ground: GroundGl, scene: GroundScene, size: PictureSize, { window, parts, bake }: JoinedGround & { bake: GroundBake }): void => {
  const { gl, textures } = ground, { left, top } = scene, spiked = parts.filter((part) => part.ground.hasSpikes);
  if (!scene.spikes || spiked.length === 0) return;
  const { beat, lamps } = scene.spikes;
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  for (const part of spiked) {
    const scissor = partScissor(part, scene, size), found = lamps.get(part.key) ?? [], [across, down] = [part.home[0] - window.left, part.home[1] - window.top];
    if (!scissor) continue;
    paletteTexture(gl, part.palette, textures.palette);
    runSpikes(ground, scene, size, { bake, beat, scissor, view: [left - window.left, top - window.top], lamps: found.map(([x, y, strength]): SpikeLamp => [x + across, y + down, strength]) });
  }
  gl.disable(gl.BLEND);
};

export { drawJoinedSpikes };
