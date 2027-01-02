/* @layer bridge-wasm @kind logic */
import type { ShadowMood } from '../../shadow-casting-types';
import type { LightFrame } from '../renderer';
import { bladeFrame } from './blade-frame';
import { framePlaces } from './frame-places';
import { frameState } from './frame-state';
import { isIris } from './is-iris';
import type { LiveFrame, OutsideParts } from './live-scene.type';

const outsideFrame = (frame: LiveFrame, mood: ShadowMood, { state, places, air, mixed, drift }: OutsideParts): LightFrame => {
  const { project, core, view, flame, time } = frame, isClosed = isIris(core);
  return {
    blade: bladeFrame(frame), picture: view.picture, isClean: view.isClean, view: { width: view.width, height: view.height }, drawnBox: view.drawnBox,
    goesOn: view.goesOn && !isClosed, circle: view.goesOn && isClosed ? core.circle : null,
    mask: core.mask, mood, flame, air, time, drift, strength: state.strength * state.clearness * project.strength,
    places: framePlaces(places, frame), ...mixed, ...frameState(core, state.hour),
  };
};

export { outsideFrame };
