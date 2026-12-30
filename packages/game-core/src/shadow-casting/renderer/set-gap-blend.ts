/* @layer bridge-wasm @kind logic */
const setGapBlend = (gl: WebGL2RenderingContext): void => {
  gl.enable(gl.BLEND);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE);
};

export { setGapBlend };
