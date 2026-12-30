/* @layer bridge-wasm @kind logic */
import type { PlacedLight, ReachedLight } from './frame-light.type';
import { lightAt } from './light-at';
import { DOORSTEP_PX, FAINTEST_CAST } from './renderer.constants';
import type { ShownPlace, StandingCast } from './renderer.type';

const reachedLights = ({ scene }: ShownPlace, cast: StandingCast, lights: readonly PlacedLight[]): ReachedLight[] =>
  lights.filter(({ castsShadows, carrier, isWindow, y }) => castsShadows && carrier !== cast.number && !(isWindow && cast.foot < y + DOORSTEP_PX))
    .map((light) => ({ light, weight: lightAt(scene, cast, light) * Math.max(...light.color) }))
    .filter(({ weight }) => weight > FAINTEST_CAST);

export { reachedLights };
