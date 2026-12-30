/* @layer bridge-wasm @kind logic */
import { AHEAD_PX, LOOK_STRENGTH } from './path-ribbon.constants';
import type { RibbonFrame, RibbonLook } from './path-ribbon.type';
import type { RibbonMasks, RibbonUniforms } from './ribbon-gl.type';

const setRibbonLook = (gl: WebGLRenderingContext, at: RibbonUniforms, look: RibbonLook) => (frame: RibbonFrame, { ground, hasLayers }: RibbonMasks): void => {
  const { view, colours: [deep, pale] } = frame;
  gl.uniform4f(at.view, view.left, view.top, view.width, view.height);
  gl.uniform2f(at.coverAt, ground.x, ground.y);
  gl.uniform1f(at.coverSide, ground.side);
  gl.uniform1i(at.cover, 0);
  gl.uniform1i(at.hud, 1);
  gl.uniform1i(at.layers, 2);
  gl.uniform1f(at.hasLayers, hasLayers ? 1 : 0);
  gl.uniform2f(at.hudAt, frame.hudAt.x, frame.hudAt.y);
  gl.uniform3f(at.deep, ...deep);
  gl.uniform3f(at.pale, ...pale);
  gl.uniform1f(at.time, frame.seconds);
  gl.uniform1f(at.ahead, AHEAD_PX[look]);
  gl.uniform1f(at.strength, frame.strength * LOOK_STRENGTH[look]);
  gl.uniform1f(at.light, frame.light);
  gl.uniform1f(at.move, frame.moves ? 1 : 0);
  gl.uniform1f(at.grain, frame.blownUp?.grain ?? 1);
  gl.uniform1f(at.trail, frame.blownUp?.trail ?? 0);
};

export { setRibbonLook };
