/* @layer bridge-wasm @kind logic */
import type { LightScene } from '../height-scene';
import { FAINTEST_CAST, LONGEST_CAST_SLOPE, SHORTEST_CAST_SLOPE, WAY_STEPS } from './renderer.constants';
import type { CastLight, RoomCone, ShownPlace, StandingCast } from './renderer.type';

type Lamp = LightScene['lamps'][number];

const isOpen = ({ plan, width, height }: LightScene, cast: StandingCast, lamp: Lamp): boolean => {
  for (let step = 1; step < WAY_STEPS; step += 1) {
    const share = step / WAY_STEPS;
    const x = Math.round(cast.x + (lamp.x - cast.x) * share), y = Math.round(cast.foot + (lamp.y - cast.foot) * share);
    if (x < 0 || y < 0 || x >= width || y >= height) continue;
    if ((plan[(y * width + x) * 2] ?? 0) > cast.ground + 4 + (lamp.height - cast.ground) * share + 4) return false;
  }
  return true;
};

const lightFrom = (cast: StandingCast, lamp: Lamp): CastLight => {
  const x = lamp.x - cast.x, y = lamp.y - cast.foot;
  const away = Math.max(1, Math.hypot(x, y));
  const near = Math.max(0, 1 - away / lamp.radius);
  const slope = Math.min(SHORTEST_CAST_SLOPE, Math.max(LONGEST_CAST_SLOPE, lamp.height / away));
  return { flat: [x / away, y / away, slope], share: Math.min(1, near * near * lamp.strength * 2.6) };
};

const lampOfCast = (cone: RoomCone | null) => (cast: StandingCast, { scene, place }: ShownPlace): CastLight | null => {
  const hand: Lamp[] = cone ? [{ x: cone.x + place.left, y: cone.y + place.top, height: 14, radius: 120, strength: 1, color: '' }] : [];
  let best: CastLight | null = null;
  for (const lamp of [...scene.lamps, ...hand]) {
    const light = lightFrom(cast, lamp);
    if (light.share > (best?.share ?? FAINTEST_CAST) && isOpen(scene, cast, lamp)) best = light;
  }
  return best;
};

export { lampOfCast };
