/* @layer bridge-wasm @kind logic */
import type { DoorInputs } from '../doors';
import type { Renderer } from './renderer-state.type';

const drawAir = ({ gl, doors, layers }: Renderer, inputs: DoorInputs): void => {
  const passes = doors.air.filter((pass) => pass.isNeeded(inputs));
  if (passes.length === 0 || !layers.lit) return;
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
  for (const pass of passes) pass.draw({ ...inputs, lit: layers.lit.texture });
};

export { drawAir };
