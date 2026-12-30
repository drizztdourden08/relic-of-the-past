/* @layer bridge-wasm @kind logic */
const uploadMask = (gl: WebGL2RenderingContext, texture: WebGLTexture, mask: { data: Uint8Array; width: number; height: number }): void => {
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8UI, mask.width, mask.height, 0, gl.RG_INTEGER, gl.UNSIGNED_BYTE, mask.data);
};

export { uploadMask };
