/* @layer bridge-wasm @kind logic */
const byteTexture = (gl: WebGL2RenderingContext, bytes: { data: Uint8Array; width: number; height: number; isColor: boolean }, texture: WebGLTexture): void => {
  const { data, width, height, isColor } = bytes;
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, isColor ? gl.RGBA8 : gl.R8, width, height, 0, isColor ? gl.RGBA : gl.RED, gl.UNSIGNED_BYTE, data);
};

export { byteTexture };
