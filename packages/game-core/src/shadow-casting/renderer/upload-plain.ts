/* @layer bridge-wasm @kind logic */
import type { Renderer } from './renderer-state.type';
import type { PlainPicture } from './frame-light.type';
import type { WaterOver } from './renderer.type';

const uploadPlain = ({ gl, plain }: Renderer, room: PlainPicture, waterOver: WaterOver | null): void => {
  const { data, width, height } = room, painted = waterOver?.(room) ?? null;
  gl.activeTexture(gl.TEXTURE0);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.bindTexture(gl.TEXTURE_2D, plain);
  if (painted) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, painted);
  else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
};

export { uploadPlain };
