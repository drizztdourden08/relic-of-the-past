/* @layer bridge-wasm @kind logic */
import type { ShadowMood } from '../../shadow-casting-types';
import type { LightFrame } from '../renderer';
import { bladeFrame } from './blade-frame';
import { framePlaces } from './frame-places';
import { frameState } from './frame-state';
import { IRIS_MODULES } from './live-scene.constants';
import type { LiveFrame, OutsideParts } from './live-scene.type';

const outsideFrame = (frame: LiveFrame, mood: ShadowMood, { state, places, air, mixed, drift }: OutsideParts): LightFrame => {
  const { project, core, view, flame, time } = frame;
  return {
    blade: bladeFrame(frame), picture: view.picture, isClean: view.isClean, view: { width: view.width, height: view.height }, drawnBox: view.drawnBox,
    goesOn: view.goesOn && !IRIS_MODULES.has(core.mainModule) && places.at(-1)?.isFlat !== true,
    mask: core.mask, mood, flame, air, time, drift, strength: state.strength * state.clearness * project.strength,
    places: framePlaces(places, frame), ...mixed, ...frameState(core, state.hour),
  };
};

export { outsideFrame };
