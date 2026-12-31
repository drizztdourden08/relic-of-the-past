/* @layer bridge-wasm @kind logic */
import { lampList } from '../ground-spikes';
import type { GroundGl, GroundScene, PictureSize, ShownBake } from './ground-renderer.type';

const drawSpikes = ({ gl, spikes, textures }: GroundGl, scene: GroundScene, size: PictureSize, bakes: readonly ShownBake[]): void => {
  const { mask: { width, height }, colors, left, top } = scene;
  if (!scene.spikes) return;
  const { beat, lamps } = scene.spikes;
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  for (const { key, home, bake } of bakes) {
    if (!bake.hasSpikes) continue;
    spikes.run({
      target: { framebuffer: null, ...size }, box: [0, 0, width, height], isFlipped: true, lists: { u_lamps: lampList(lamps.get(key) ?? []) },
      textures: { u_picture: textures.picture, u_mask: textures.mask, u_shown: textures.entries, u_palette: textures.palette, u_entries: bake.entries },
      floats: { u_bright: colors.brightness, u_mixed: colors.veilShare, u_beat: beat },
      vectors: { u_view: [left - home[0], top - home[1]], u_size: [bake.width, bake.height] },
    });
  }
  gl.disable(gl.BLEND);
};

export { drawSpikes };
