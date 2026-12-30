/* @layer bridge-wasm @kind logic */
import type { PlacedLight, ReachedLight } from './frame-light.type';
import { lightAt } from './light-at';
import { FAINTEST_CAST } from './renderer.constants';
import type { ShownPlace, StandingCast } from './renderer.type';

const reachedLights = ({ scene }: ShownPlace, cast: StandingCast, lights: readonly PlacedLight[]): ReachedLight[] =>
  lights.filter(({ castsShadows, carrier }) => castsShadows && carrier !== cast.number)
    .map((light) => ({ light, weight: lightAt(scene, cast, light) * Math.max(...light.color) }))
    .filter(({ weight }) => weight > FAINTEST_CAST);

export { reachedLights };
