/* @layer bridge-wasm @kind logic */
import { footList } from './foot-list';
import type { GroundGl, GroundScene, PictureSize, ShownLayers } from './ground-renderer.type';
import { placeTones } from './place-tones';
import { tonesTexture } from './tones-texture';

const showGround = ({ gl, show, textures }: GroundGl, scene: GroundScene, size: PictureSize, { bakes, living }: ShownLayers): void => {
  const { width, height } = scene.mask, lists = { u_footRows: footList(scene.footRows) };
  for (const [at, { home, surface, bake }] of bakes.entries()) {
    tonesTexture(gl, placeTones(scene.colors.palette, surface), textures.tones);
    show.run({
      target: { framebuffer: null, ...size }, box: [0, 0, width, height], isFlipped: true, lists,
      textures: {
        u_picture: textures.picture, u_mask: textures.mask, u_shown: textures.entries, u_tones: textures.tones, u_palette: textures.palette,
        u_entries: bake.entries, u_clean: bake.clean, u_baked: bake.layers.baked.texture, u_under: bake.layers.under.texture, u_living: living ?? textures.picture,
      },
      floats: { u_isFirst: at === 0 ? 1 : 0, u_isLiving: living ? 1 : 0, u_bright: scene.colors.brightness, u_mixed: scene.colors.veilShare, u_isRoom: bake.isRoom ? 1 : 0 },
      vectors: { u_view: [scene.left - home[0], scene.top - home[1]], u_size: [bake.width, bake.height], u_shade: [...scene.shade, 0] },
    });
  }
};

export { showGround };
