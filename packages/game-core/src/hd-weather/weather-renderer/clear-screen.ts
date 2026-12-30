/* @layer bridge-wasm @kind logic */
const clearScreen = (gl: WebGL2RenderingContext): void => {
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);
};

export { clearScreen };
