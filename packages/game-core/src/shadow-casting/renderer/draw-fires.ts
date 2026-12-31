/* @layer bridge-wasm @kind logic */
import { lightSwitches } from '../../light-switches';
import { STILL_AIR } from '../../real-fire';
import { castList } from './cast-list';
import { drawnOf } from './drawn-of';
import type { Renderer } from './renderer-state.type';
import type { LightFrame, ShownPlace } from './renderer.type';

const drawFires = ({ fire, picture, mask, quality }: Renderer, frame: LightFrame, { place }: ShownPlace): void => {
  const { flame, view, strength, air = STILL_AIR, dim } = frame, { fires } = place;
  if (lightSwitches.realFire) fire.prepare(lightSwitches.modernFire);
  if (fires.length > 0) fire.draw({ fires, flame, picture, mask, view, drawn: drawnOf(frame), strength: strength * (dim?.bright ?? 1), isIris: dim?.isIris === true, air, isModern: lightSwitches.modernFire, isSimple: quality === 'low', casts: castList(place), corner: [place.left, place.top] });
};

export { drawFires };
