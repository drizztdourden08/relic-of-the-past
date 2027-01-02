/* @layer bridge-wasm @kind logic */
import { paletteTexture } from '../../hd-water/water-renderer/palette-texture';
import { footList } from './foot-list';
import type { GroundGl, GroundScene, PictureSize } from './ground-renderer.type';
import { partScissor } from './part-scissor';
import { placeTones } from './place-tones';
import type { JoinedLayers } from './show-joined.type';
import { shownTextures } from './shown-textures';
import { tonesTexture } from './tones-texture';

const showJoined = (ground: GroundGl, scene: GroundScene, size: PictureSize, { bake, living, window, parts }: JoinedLayers): void => {
  const { gl, show, textures } = ground, { mask, colors, left, top } = scene, lists = { u_footRows: footList(scene.footRows) };
  const run = (isFirst: boolean, scissor?: readonly [number, number, number, number]): void => show.run({
    target: { framebuffer: null, ...size }, box: [0, 0, mask.width, mask.height], isFlipped: true, lists, ...(scissor ? { scissor } : {}),
    textures: shownTextures(ground, bake, living),
    floats: { u_isFirst: isFirst ? 1 : 0, u_isLiving: living ? 1 : 0, u_bright: colors.brightness, u_mixed: colors.veilShare, u_isRoom: bake.isRoom ? 1 : 0 },
    vectors: { u_view: [left - window.left, top - window.top], u_size: isFirst ? [0, 0] : [bake.width, bake.height], u_shade: [...scene.shade, 0] },
  });
  run(true);
  for (const part of parts) {
    const scissor = partScissor(part, scene, size);
    if (!scissor) continue;
    tonesTexture(gl, placeTones(part.palette, part.ground.surface), textures.tones);
    paletteTexture(gl, part.palette, textures.palette);
    run(false, scissor);
  }
};

export { showJoined };
