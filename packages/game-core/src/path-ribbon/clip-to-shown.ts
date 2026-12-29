/* @layer bridge-wasm @kind logic */
import type { RibbonFrame } from './path-ribbon.type';

const clipToShown = (gl: WebGLRenderingContext, { view, black }: RibbonFrame): void => {
  const { width, height } = gl.canvas;
  const [across, down] = [width / view.width, height / view.height];
  const [left, bottom] = [Math.ceil(black.left * across), Math.ceil(black.bottom * down)];
  const [right, top] = [Math.ceil(black.right * across), Math.ceil(black.top * down)];
  gl.enable(gl.SCISSOR_TEST);
  gl.scissor(left, bottom, Math.max(0, width - left - right), Math.max(0, height - bottom - top));
};

export { clipToShown };
