/* @layer bridge-wasm @kind logic */
import type { LeafFrame, LeafProgram } from './leaf-paint.type';
import { leafTones } from './leaf-tones';

const setLeafFrame = ({ gl, at }: LeafProgram, { width, height, scale, sun, lying, seconds, brightness, wind }: LeafFrame): void => {
  gl.uniform2f(at('u_frame'), width, height);
  gl.uniform1f(at('u_scale'), scale);
  gl.uniform4f(at('u_sun'), ...sun);
  gl.uniform1f(at('u_lying'), lying);
  gl.uniform1f(at('u_seconds'), seconds);
  gl.uniform1f(at('u_bright'), brightness);
  gl.uniform3fv(at('u_tones'), leafTones);
  gl.uniform2f(at('u_windWay'), ...wind.u_windWay);
  gl.uniform2f(at('u_windMiddle'), ...wind.u_windMiddle);
  gl.uniform3f(at('u_windPhase'), ...wind.u_windPhase);
  gl.uniform3f(at('u_windSize'), ...wind.u_windSize);
};

export { setLeafFrame };
