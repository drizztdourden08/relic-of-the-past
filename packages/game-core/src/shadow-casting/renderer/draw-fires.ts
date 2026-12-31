/* @layer bridge-wasm @kind logic */
import { castList } from './cast-list';
import type { Renderer } from './renderer-state.type';
import type { LightFrame, ShownPlace } from './renderer.type';

const drawFires = ({ fire, picture, mask }: Renderer, { fires = [], flame, view, strength }: LightFrame, { place }: ShownPlace): void => {
  if (fires.length > 0 && fire) fire.draw({ fires, flame, picture, mask, view, strength, casts: castList(place), corner: [place.left, place.top] });
};

export { drawFires };
