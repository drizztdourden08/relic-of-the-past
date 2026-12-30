/* @layer bridge-wasm @kind logic */
import type { DoorInputs } from '../doors';
import type { Renderer } from './renderer-state.type';
import type { SpriteGlow } from './frame-light.type';

const drawGlow = ({ gl, doors }: Renderer, inputs: DoorInputs, glows: readonly SpriteGlow[]): void => {
  if (glows.length === 0 || doors.glow.length === 0) return;
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
  for (const pass of doors.glow) pass.draw(inputs, glows);
};

export { drawGlow };
