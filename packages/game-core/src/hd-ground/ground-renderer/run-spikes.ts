/* @layer bridge-wasm @kind logic */
import { lampList } from '../ground-spikes';
import type { GroundGl, GroundScene, PictureSize, SpikeArea } from './ground-renderer.type';

const runSpikes = ({ spikes, blades, textures }: GroundGl, { mask: { width, height }, colors }: GroundScene, size: PictureSize, { bake, view, lamps, beat, scissor }: SpikeArea): void => {
  for (const pass of [spikes, blades.still]) {
    pass.run({
      target: { framebuffer: null, ...size }, box: [0, 0, width, height], isFlipped: true, lists: { u_lamps: lampList(lamps) }, ...(scissor ? { scissor } : {}),
      textures: { u_picture: textures.picture, u_mask: textures.mask, u_shown: textures.entries, u_palette: textures.palette, u_entries: bake.entries, u_hub: blades.hub },
      floats: { u_bright: colors.brightness, u_mixed: colors.veilShare, u_beat: beat },
      vectors: { u_view: view, u_size: [bake.width, bake.height] },
    });
  }
};

export { runSpikes };
