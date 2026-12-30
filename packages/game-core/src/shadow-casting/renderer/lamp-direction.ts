/* @layer bridge-wasm @kind logic */
import type { PlacedLight } from './frame-light.type';
import type { CastLight, StandingCast } from './renderer.type';

const lampDirection = (cast: StandingCast, light: PlacedLight, share: number): CastLight => {
  const x = light.x - cast.x, y = light.y - cast.foot;
  const away = Math.max(1, Math.hypot(x, y)), height = Math.max(1, light.height - cast.ground);
  return { flat: [x / away, y / away, height / away], share, lamp: { height, away, reach: light.reach } };
};

export { lampDirection };
