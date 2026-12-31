/* @layer bridge-wasm @kind logic */
import type { Renderer } from './renderer-state.type';
import type { LightFrame } from './renderer.type';

const drawBlade = ({ blade: pass, picture, mask }: Renderer, { blade, view, time, strength }: LightFrame): void => {
  if (blade && pass) pass.draw({ ...blade, picture, mask, view, time, strength });
};

export { drawBlade };
