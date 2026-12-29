/* @layer renderer-app @kind constants */
import { devTeleport, TELEPORT_CODE } from '@rotp/game-core';
import { callBird } from './call-bird';
import { flyStage } from './fly-stage';
import { LAND_WAIT_FRAMES, LOST, MAP_WAIT_FRAMES } from './fly.constants';
import type { FlyRun, FlyStage, FlyStep } from './fly.type';
import { landOnHostMap } from './land-on-host-map';
import { pickLanding } from './pick-landing';
import { waitForFlight } from './wait-for-flight';

const FLY_STAGES: Readonly<Record<FlyStage, (run: FlyRun) => Promise<FlyStep>>> = {
  'ground': callBird,
  'bird': (run) => waitForFlight(run, () => flyStage(run.core) !== 'bird', MAP_WAIT_FRAMES, LOST),
  'map-opens': (run) => waitForFlight(run, () => landOnHostMap(run) || flyStage(run.core) !== 'map-opens', MAP_WAIT_FRAMES, LOST),
  'map': pickLanding,
  'lands': (run) => waitForFlight(run, () =>
    flyStage(run.core) === 'ground' && devTeleport.playState(run.core).code === TELEPORT_CODE.ok, LAND_WAIT_FRAMES, LOST),
};

export { FLY_STAGES };
