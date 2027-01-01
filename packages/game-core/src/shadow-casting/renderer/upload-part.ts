/* @layer bridge-wasm @kind logic */
import type { LightScene } from '../height-scene';
import type { PixelPart } from './frame-light.type';
import type { SceneSlot } from './renderer.type';

const uploadPart = (gl: WebGL2RenderingContext, { textures, baked }: SceneSlot, scene: LightScene, { x, y, width, height }: PixelPart): void => {
  const { surface, plan, marks, tint, land, panes } = scene;
  const put = (texture: WebGLTexture, type: number, data: ArrayBufferView, down = 0): void => {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, x, y + down, width, height, gl.RGBA, type, data);
  };
  gl.activeTexture(gl.TEXTURE0);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.pixelStorei(gl.UNPACK_ROW_LENGTH, scene.width);
  gl.pixelStorei(gl.UNPACK_SKIP_PIXELS, x);
  gl.pixelStorei(gl.UNPACK_SKIP_ROWS, y);
  put(textures.surface, gl.FLOAT, surface);
  put(textures.plan, gl.FLOAT, plan);
  put(textures.marks, gl.UNSIGNED_BYTE, marks);
  put(textures.marksAndLand, gl.UNSIGNED_BYTE, marks);
  if (land) put(textures.marksAndLand, gl.UNSIGNED_BYTE, new Uint8Array(land.buffer), scene.height);
  if (tint) put(textures.tint, gl.UNSIGNED_BYTE, tint);
  for (const name of [gl.UNPACK_ROW_LENGTH, gl.UNPACK_SKIP_PIXELS, gl.UNPACK_SKIP_ROWS]) gl.pixelStorei(name, 0);
  gl.bindTexture(gl.TEXTURE_2D, textures.windows);
  if (panes) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, panes.width, panes.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, panes.data);
  Object.assign(baked, { pending: null, light: '', flash: '', lamps: '', beams: '' });
};

export { uploadPart };
