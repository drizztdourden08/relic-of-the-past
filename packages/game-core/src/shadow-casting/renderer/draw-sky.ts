/* @layer bridge-wasm @kind logic */
import type { DoorInputs } from '../doors';
import { fitLayer } from '../gl-passes';
import { clearLayer } from './clear-layer';
import { SKY_SCALE } from './renderer.constants';
import type { Renderer } from './renderer-state.type';

const drawSky = ({ gl, doors, layers }: Renderer, inputs: DoorInputs): boolean => {
  const passes = doors.sky.filter((pass) => pass.isNeeded(inputs));
  if (passes.length === 0) return false;
  const { width, height } = inputs.view;
  const target = layers.sky = clearLayer(gl, fitLayer(gl, layers.sky, Math.round(width * SKY_SCALE), Math.round(height * SKY_SCALE)), [1, 1, 1, 1]);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.DST_COLOR, gl.ZERO);
  for (const pass of passes) pass.draw(inputs, target);
  gl.disable(gl.BLEND);
  return true;
};

export { drawSky };
