/* @layer bridge-wasm @kind logic */
import { lightSwitches } from '../../light-switches';
import { areaFireKeepers, areaFires, NO_FIRES } from '../../real-fire';
import { standingCasts } from '../core-frame';
import type { LightFrame } from '../renderer';
import { areaHome } from './area-home';
import type { LiveFrame, LivePlace } from './live-scene.type';

const framePlaces = (places: readonly LivePlace[], { core, view, time }: LiveFrame): LightFrame['places'] => places.map(({ area, scene }) => {
  const home = areaHome(area);
  const corner = { left: view.left - home[0], top: view.top - home[1] }, { mask } = core;
  return { ...corner, home, casts: standingCasts(core.casts, { ...corner, mask }, scene), fires: areaFireKeepers.of(area, lightSwitches.realFire ? areaFires(area) : NO_FIRES, time) };
});

export { framePlaces };
