/* @layer bridge-wasm @kind logic */
import { lightSwitches } from '../../light-switches';
import { STILL_AIR } from '../../real-fire';
import { castList } from './cast-list';
import { drawnOf } from './drawn-of';
import type { Renderer } from './renderer-state.type';
import type { LightFrame, LitPlace, ShownPlace } from './renderer.type';

const litParts = (place: LitPlace): readonly LitPlace[] => place.parts?.map(({ home, fires }): LitPlace => {
  const across = home[0] - place.home[0], down = home[1] - place.home[1];
  return { left: place.left - across, top: place.top - down, home, fires, casts: place.casts.map((cast) => ({ ...cast, x: cast.x - across, foot: cast.foot - down })) };
}) ?? [place];

const drawFires = ({ fire, picture, mask, quality }: Renderer, frame: LightFrame, { place: shown }: ShownPlace): void => {
  const { flame, view, strength, air = STILL_AIR, dim } = frame;
  if (lightSwitches.realFire) fire.prepare(lightSwitches.modernFire);
  for (const place of litParts(shown).filter(({ fires }) => fires.length > 0)) fire.draw({ fires: place.fires, flame, picture, mask, view, drawn: drawnOf(frame), strength: strength * (dim?.bright ?? 1), isIris: dim?.isIris === true, air, isModern: lightSwitches.modernFire, isSimple: quality === 'low', casts: castList(place), corner: [place.left, place.top] });
};

export { drawFires };
