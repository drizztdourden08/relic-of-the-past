/* @layer bridge-wasm @kind logic */
import { rectShared } from '../../shadow-casting/joined-land';
import type { Rect } from '../../shadow-casting/joined-land';
import { paletteTexture } from '../../hd-water/water-renderer/palette-texture';
import type { GroundBake } from '../ground-bake';
import type { JoinedGround, JoinedPart } from '../joined-ground';
import { footList } from './foot-list';
import type { GroundGl, GroundScene, PictureSize } from './ground-renderer.type';
import { placeTones } from './place-tones';
import { tonesTexture } from './tones-texture';

interface JoinedLayers extends JoinedGround {
  bake: GroundBake;
  living: WebGLTexture | null;
}

const scissorOf = ({ home: [left, top], ground }: JoinedPart, { left: viewLeft, top: viewTop, mask }: GroundScene, { width, height }: PictureSize): readonly [number, number, number, number] | null => {
  const seen: Rect = { left: 0, top: 0, right: mask.width, bottom: mask.height }, cut = rectShared(seen, { left: left - viewLeft, top: top - viewTop, right: left - viewLeft + ground.width, bottom: top - viewTop + ground.height });
  if (!cut) return null;
  const across = width / mask.width, down = height / mask.height, from = Math.round(cut.left * across), to = Math.round(cut.right * across), low = Math.round(cut.bottom * down);
  return [from, height - low, to - from, low - Math.round(cut.top * down)];
};

const showJoined = ({ gl, show, textures }: GroundGl, scene: GroundScene, size: PictureSize, { bake, living, window, parts }: JoinedLayers): void => {
  const { mask, colors, left, top } = scene, lists = { u_footRows: footList(scene.footRows) };
  const run = (isFirst: boolean, scissor?: readonly [number, number, number, number]): void => show.run({
    target: { framebuffer: null, ...size }, box: [0, 0, mask.width, mask.height], isFlipped: true, lists, ...(scissor ? { scissor } : {}),
    textures: {
      u_picture: textures.picture, u_mask: textures.mask, u_shown: textures.entries, u_tones: textures.tones, u_palette: textures.palette,
      u_entries: bake.entries, u_clean: bake.clean, u_baked: bake.layers.baked.texture, u_under: bake.layers.under.texture, u_living: living ?? textures.picture,
    },
    floats: { u_isFirst: isFirst ? 1 : 0, u_isLiving: living ? 1 : 0, u_bright: colors.brightness, u_mixed: colors.veilShare, u_isRoom: 0 },
    vectors: { u_view: [left - window.left, top - window.top], u_size: isFirst ? [0, 0] : [bake.width, bake.height], u_shade: [...scene.shade, 0] },
  });
  run(true);
  for (const part of parts) {
    const scissor = scissorOf(part, scene, size);
    if (!scissor) continue;
    tonesTexture(gl, placeTones(part.palette, part.ground.surface), textures.tones);
    paletteTexture(gl, part.palette, textures.palette);
    run(false, scissor);
  }
};

export { showJoined };
