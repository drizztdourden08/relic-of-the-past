/* @layer bridge-wasm @kind logic */
import { isLayerHidden } from '../../hd-weather/core-weather';
import { weatherNow } from '../../hd-weather/weather-now';
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { CoreLightFrame } from '../core-frame';
import { fadeLight } from './fade-light';
import { isCut } from './is-cut';
import { isLit } from './is-lit';
import type { LiveFrame, LivePlaces, Outside } from './live-scene.type';

const clearnessOf = (project: ShadowCastingProject, core: CoreLightFrame): number => (core.isMisty && !isLayerHidden() ? project.mistStrength : 1);

const isLeft = (places: LivePlaces, { isBlack, area }: CoreLightFrame): boolean => isBlack && places.list().length > 0 && places.area() !== area;

const followOutside = ({ renderer, arrival, places, state }: Outside, frame: LiveFrame): boolean => {
  const { project, core, time } = frame, isWanted = weatherNow.at(time).grove === 0 && isLit(project, core);
  if (isLeft(places, core) || isCut(places.area(), core)) {
    arrival.start();
    state.strength = 0;
    places.clear();
  }
  if (isWanted) places.follow(project, core, { time, isHurry: arrival.isComing() });
  const step = arrival.step(core, !isWanted || places.area() === core.area, time);
  if (step === 'covers') {
    renderer.cover(frame.view, core.mask);
    return false;
  }
  fadeLight(state, isWanted && places.list().length > 0, { clearness: clearnessOf(project, core), time });
  if (step === 'opens' && isWanted) state.strength = 1;
  return true;
};

export { followOutside };
