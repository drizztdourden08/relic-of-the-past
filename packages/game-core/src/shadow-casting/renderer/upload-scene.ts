/* @layer bridge-wasm @kind logic */
import type { SceneSlot } from './renderer.type';

const uploadScene = (gl: WebGL2RenderingContext, { scene, textures, baked }: SceneSlot): void => {
  if (!scene) return;
  const { width, height, surface, plan, marks, tint } = scene;
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, textures.surface);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, width, height, 0, gl.RGBA, gl.FLOAT, surface);
  gl.bindTexture(gl.TEXTURE_2D, textures.plan);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, width, height, 0, gl.RGBA, gl.FLOAT, plan);
  gl.bindTexture(gl.TEXTURE_2D, textures.marks);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, marks);
  gl.bindTexture(gl.TEXTURE_2D, textures.tint);
  if (tint) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, tint);
  baked.light = '';
  baked.flash = '';
  baked.lamps = false;
};

export { uploadScene };
