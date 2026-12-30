/* @layer bridge-wasm @kind logic */
import { LONGEST_CAST_SLOPE, SHORTEST_CAST_SLOPE } from './renderer.constants';
import type { PlacedLight } from './frame-light.type';
import type { CastLight, StandingCast } from './renderer.type';

const lampDirection = (cast: StandingCast, light: PlacedLight): CastLight['flat'] => {
  const x = light.x - cast.x, y = light.y - cast.foot;
  const away = Math.max(1, Math.hypot(x, y));
  return [x / away, y / away, Math.min(SHORTEST_CAST_SLOPE, Math.max(LONGEST_CAST_SLOPE, (light.height - cast.ground) / away))];
};

export { lampDirection };
