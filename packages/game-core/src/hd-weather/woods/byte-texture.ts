/* @layer bridge-wasm @kind logic */
const byteTexture = (gl: WebGL2RenderingContext, bytes: { data: Uint8Array; width: number; height: number; channels: 1 | 2 }, texture: WebGLTexture): void => {
  const { data, width, height, channels } = bytes;
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, channels === 1 ? gl.R8 : gl.RG8, width, height, 0, channels === 1 ? gl.RED : gl.RG, gl.UNSIGNED_BYTE, data);
};

export { byteTexture };
