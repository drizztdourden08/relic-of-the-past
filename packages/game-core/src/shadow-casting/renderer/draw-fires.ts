/* @layer bridge-wasm @kind logic */
import { lightSwitches } from '../../light-switches';
import { STILL_AIR } from '../../real-fire';
import { castList } from './cast-list';
import type { Renderer } from './renderer-state.type';
import type { LightFrame, ShownPlace } from './renderer.type';

const drawFires = ({ fire, picture, mask }: Renderer, { flame, view, strength, air = STILL_AIR }: LightFrame, { place }: ShownPlace): void => {
  const { fires } = place;
  if (fires.length > 0 && fire) fire.draw({ fires, flame, picture, mask, view, strength, air, isModern: lightSwitches.modernFire, casts: castList(place), corner: [place.left, place.top] });
};

export { drawFires };
