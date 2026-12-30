/* @layer bridge-wasm @kind logic */
import type { LampPicture } from '../height-scene';
import type { SceneSlot } from './renderer.type';

const uploadLamps = (gl: WebGL2RenderingContext, { scene, textures }: SceneSlot, lamps: readonly LampPicture[]): void => {
  if (!scene?.added || lamps.length === 0) return;
  gl.activeTexture(gl.TEXTURE0);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.bindTexture(gl.TEXTURE_2D, textures.added);
  for (const { left, top, width, height, data } of lamps) gl.texSubImage2D(gl.TEXTURE_2D, 0, left, top, width, height, gl.RGBA, gl.UNSIGNED_BYTE, data);
};

export { uploadLamps };
