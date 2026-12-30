/* @layer bridge-wasm @kind logic */
import type { DoorInputs } from '../doors';
import { drawnOf } from './drawn-of';
import type { Renderer } from './renderer-state.type';
import type { LightFrame, ShownPlace } from './renderer.type';

const doorInputs = ({ gl, quad, picture, plain, mask, quality }: Renderer, frame: LightFrame, places: readonly ShownPlace[]): DoorInputs => {
  const { view, goesOn = false, time, strength, clock, weather } = frame;
  return { gl, quad, picture: frame.room?.plain ? plain : picture, mask, places, view, drawnBox: drawnOf(frame), goesOn, time, strength, quality, clock, weather };
};

export { doorInputs };
