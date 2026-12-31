/* @layer bridge-wasm @kind logic */
const keepToBox = (gl: WebGL2RenderingContext, [left, top, right, bottom]: readonly [left: number, top: number, right: number, bottom: number], { height, scale }: { height: number; scale: number }): void => {
  gl.enable(gl.SCISSOR_TEST);
  gl.scissor(left * scale, (height - bottom) * scale, Math.max(0, right - left) * scale, Math.max(0, bottom - top) * scale);
};

export { keepToBox };
