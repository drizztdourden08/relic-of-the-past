/* @layer bridge-wasm @kind logic */
import type { SceneSlot } from './renderer.type';

const uploadScene = (gl: WebGL2RenderingContext, { scene, textures, baked }: SceneSlot): void => {
  if (!scene) return;
  const { width, height, surface, plan, marks, tint, land, glass, added, panes, halves } = scene, heights = halves ? gl.HALF_FLOAT : gl.FLOAT;
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, textures.surface);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, width, height, 0, gl.RGBA, heights, halves?.surface ?? surface);
  gl.bindTexture(gl.TEXTURE_2D, textures.plan);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, width, height, 0, gl.RGBA, heights, halves?.plan ?? plan);
  gl.bindTexture(gl.TEXTURE_2D, textures.marks);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, marks);
  gl.bindTexture(gl.TEXTURE_2D, textures.marksAndLand);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, width, height * 2, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, marks);
  if (land) gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, height, width, height, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(land.buffer));
  gl.bindTexture(gl.TEXTURE_2D, textures.tint);
  if (tint) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, tint);
  gl.bindTexture(gl.TEXTURE_2D, textures.windows);
  if (panes) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, panes.width, panes.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, panes.data);
  if (glass) {
    gl.bindTexture(gl.TEXTURE_2D, textures.glass);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, glass);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  }
  if (added) {
    gl.bindTexture(gl.TEXTURE_2D, textures.added);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, added);
  }
  baked.pending = null;
  baked.light = '';
  baked.seam = '';
  baked.flash = '';
  baked.lamps = '';
  baked.beams = '';
};

export { uploadScene };
