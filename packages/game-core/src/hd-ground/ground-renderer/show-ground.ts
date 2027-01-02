/* @layer bridge-wasm @kind logic */
import { footList } from './foot-list';
import type { GroundGl, GroundScene, PictureSize, ShownLayers } from './ground-renderer.type';
import { placeTones } from './place-tones';
import { shownTextures } from './shown-textures';
import { tonesTexture } from './tones-texture';

const showGround = (ground: GroundGl, scene: GroundScene, size: PictureSize, { bakes, living }: ShownLayers): void => {
  const { gl, show, textures } = ground, { width, height } = scene.mask, lists = { u_footRows: footList(scene.footRows) };
  for (const [at, { home, surface, bake }] of bakes.entries()) {
    tonesTexture(gl, placeTones(scene.colors.palette, surface), textures.tones);
    show.run({
      target: { framebuffer: null, ...size }, box: [0, 0, width, height], isFlipped: true, lists,
      textures: shownTextures(ground, bake, living),
      floats: { u_isFirst: at === 0 ? 1 : 0, u_isLiving: living ? 1 : 0, u_bright: scene.colors.brightness, u_mixed: scene.colors.veilShare, u_isRoom: bake.isRoom ? 1 : 0 },
      vectors: { u_view: [scene.left - home[0], scene.top - home[1]], u_size: [bake.width, bake.height], u_shade: [...scene.shade, 0] },
    });
  }
};

export { showGround };
