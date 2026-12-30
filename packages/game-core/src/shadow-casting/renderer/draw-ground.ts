/* @layer bridge-wasm @kind logic */
import type { DoorInputs } from '../doors';
import { fitLayer } from '../gl-passes';
import { clearLayer } from './clear-layer';
import type { Renderer } from './renderer-state.type';

const drawGround = ({ gl, doors, layers }: Renderer, inputs: DoorInputs): boolean => {
  const passes = doors.ground.filter((pass) => pass.isNeeded(inputs));
  if (passes.length === 0) return false;
  const { drawingBufferWidth: width, drawingBufferHeight: height } = gl;
  const paint = layers.paint = clearLayer(gl, fitLayer(gl, layers.paint, width, height), [0, 0, 0, 0]);
  const relief = layers.relief = clearLayer(gl, fitLayer(gl, layers.relief, width, height), [0.5, 0.5, 0, 0]);
  for (const pass of passes) pass.draw(inputs, { paint, relief });
  return true;
};

export { drawGround };
