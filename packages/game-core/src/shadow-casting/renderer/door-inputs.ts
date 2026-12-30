/* @layer bridge-wasm @kind logic */
import type { DoorInputs } from '../doors';
import type { Renderer } from './renderer-state.type';
import type { LightFrame, ShownPlace } from './renderer.type';

const doorInputs = ({ gl, quad, picture, plain, mask, quality }: Renderer, frame: LightFrame, places: readonly ShownPlace[]): DoorInputs => {
  const { view, drawnBox, time, strength, clock, weather } = frame;
  return { gl, quad, picture: frame.room?.plain ? plain : picture, mask, places, view, drawnBox: drawnBox ?? [0, 0, view.width, view.height], time, strength, quality, clock, weather };
};

export { doorInputs };
