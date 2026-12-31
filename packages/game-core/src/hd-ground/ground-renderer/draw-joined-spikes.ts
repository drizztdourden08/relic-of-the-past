/* @layer bridge-wasm @kind logic */
import { paletteTexture } from '../../hd-water/water-renderer/palette-texture';
import type { GroundBake } from '../ground-bake';
import { lampList } from '../ground-spikes';
import type { SpikeLamp } from '../ground-spikes';
import type { JoinedGround } from '../joined-ground';
import type { GroundGl, GroundScene, PictureSize } from './ground-renderer.type';
import { partScissor } from './part-scissor';

const drawJoinedSpikes = ({ gl, spikes, textures }: GroundGl, scene: GroundScene, size: PictureSize, { window, parts, bake }: JoinedGround & { bake: GroundBake }): void => {
  const { mask: { width, height }, colors, left, top } = scene, spiked = parts.filter(({ ground }) => ground.hasSpikes);
  if (!scene.spikes || spiked.length === 0) return;
  const { beat, lamps } = scene.spikes;
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  for (const part of spiked) {
    const scissor = partScissor(part, scene, size), found = lamps.get(part.key) ?? [], [across, down] = [part.home[0] - window.left, part.home[1] - window.top];
    if (!scissor) continue;
    paletteTexture(gl, part.palette, textures.palette);
    spikes.run({
      target: { framebuffer: null, ...size }, box: [0, 0, width, height], isFlipped: true, scissor, lists: { u_lamps: lampList(found.map(([x, y, strength]): SpikeLamp => [x + across, y + down, strength])) },
      textures: { u_picture: textures.picture, u_mask: textures.mask, u_shown: textures.entries, u_palette: textures.palette, u_entries: bake.entries },
      floats: { u_bright: colors.brightness, u_mixed: colors.veilShare, u_beat: beat },
      vectors: { u_view: [left - window.left, top - window.top], u_size: [bake.width, bake.height] },
    });
  }
  gl.disable(gl.BLEND);
};

export { drawJoinedSpikes };
