/* @layer bridge-wasm @kind logic */
const setCrossing = (gl: WebGL2RenderingContext, share: number): void => {
  if (share >= 1) {
    gl.disable(gl.BLEND);
    return;
  }
  gl.enable(gl.BLEND);
  gl.blendColor(0, 0, 0, share);
  gl.blendFunc(gl.CONSTANT_ALPHA, gl.ONE_MINUS_CONSTANT_ALPHA);
};

const setGapBlend = (gl: WebGL2RenderingContext): void => {
  gl.enable(gl.BLEND);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE);
};

export { setCrossing, setGapBlend };
