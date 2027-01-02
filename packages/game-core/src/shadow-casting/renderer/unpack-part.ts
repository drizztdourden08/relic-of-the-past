/* @layer bridge-wasm @kind logic */
const unpackPart = (gl: WebGL2RenderingContext, { across, left, top }: { across: number; left: number; top: number }): void => {
  gl.activeTexture(gl.TEXTURE0);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.pixelStorei(gl.UNPACK_ROW_LENGTH, across);
  gl.pixelStorei(gl.UNPACK_SKIP_PIXELS, left);
  gl.pixelStorei(gl.UNPACK_SKIP_ROWS, top);
};

export { unpackPart };
