/* @layer bridge-wasm @kind logic */
import type { ShadowMood } from '../../shadow-casting-types';
import type { LightFrame } from '../renderer';
import { bladeFrame } from './blade-frame';
import { framePlaces } from './frame-places';
import { frameState } from './frame-state';
import type { LiveFrame, OutsideParts } from './live-scene.type';

const outsideFrame = (frame: LiveFrame, mood: ShadowMood, { state, places, mixed }: OutsideParts): LightFrame => {
  const { project, core, view, time } = frame;
  return {
    blade: bladeFrame(frame), picture: view.picture, view: { width: view.width, height: view.height }, drawnBox: view.drawnBox, goesOn: view.goesOn,
    mask: core.mask, mood, time, strength: state.strength * state.clearness * project.strength,
    places: framePlaces(places, frame), ...mixed, ...frameState(core, state.hour),
  };
};

export { outsideFrame };
