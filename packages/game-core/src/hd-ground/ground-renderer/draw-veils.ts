/* @layer bridge-wasm @kind logic */
import type { GroundGl, GroundScene, PictureSize, ShownBake } from './ground-renderer.type';

const drawVeils = ({ gl, veil, textures }: GroundGl, { mask: { width, height }, left, top }: GroundScene, size: PictureSize, bakes: readonly ShownBake[]): void => {
  const late = bakes.filter(({ share }) => share < 1), across = size.width / width, down = size.height / height;
  if (late.length === 0) return;
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  for (const { home, bake, share } of late) {
    veil.run({
      target: { framebuffer: null, ...size }, box: [0, 0, width, height], isFlipped: true, textures: { u_picture: textures.picture }, floats: { u_share: 1 - share }, vectors: { u_frame: [width, height] },
      scissor: [Math.round((home[0] - left) * across), Math.round(size.height - (home[1] - top + bake.height) * down), Math.round(bake.width * across), Math.round(bake.height * down)],
    });
  }
  gl.disable(gl.BLEND);
};

export { drawVeils };
