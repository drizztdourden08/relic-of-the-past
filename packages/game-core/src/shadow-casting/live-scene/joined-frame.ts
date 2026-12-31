/* @layer bridge-wasm @kind logic */
import { lightSwitches } from '../../light-switches';
import { areaFireKeepers, areaFires, NO_FIRES } from '../../real-fire';
import { standingCasts } from '../core-frame';
import type { LightScene } from '../height-scene';
import type { Rect } from '../joined-land';
import type { LightFrame } from '../renderer';
import { areaHome } from './area-home';
import type { LiveFrame, LivePlace } from './live-scene.type';

const joinedFrame = ({ core: { casts, mask }, view, time }: LiveFrame, window: Rect, scene: LightScene, places: readonly LivePlace[]): LightFrame['places'][number] => {
  const corner = { left: view.left - window.left, top: view.top - window.top };
  return {
    ...corner, home: [window.left, window.top], casts: standingCasts(casts, { ...corner, mask }, scene), fires: [],
    parts: places.map(({ area }) => ({ home: areaHome(area), fires: areaFireKeepers.of(area, lightSwitches.realFire ? areaFires(area) : NO_FIRES, time) })),
  };
};

export { joinedFrame };
