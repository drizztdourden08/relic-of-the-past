/* @layer bridge-wasm @kind logic */
import type { DoorInputs } from '../../shadow-casting/doors/doors.type';
import { LIGHT_LIMIT, LIGHT_PARTS, MOON_PLACE } from './water-renderer.constants';
import type { WaterGlow } from './water-renderer.type';

const glowOf = ({ places, clock, view }: DoorInputs): WaterGlow => {
  const lights = new Float32Array(LIGHT_LIMIT * LIGHT_PARTS);
  const near = places.flatMap(({ scene, place }) => scene.lamps.map(({ x, y, height, strength }) => [x - place.left, y + height - place.top, Math.min(1, strength), 0]));
  const shown = near.filter(([x = 0, y = 0]) => x > 0 && y > 0 && x < view.width && y < view.height).slice(0, LIGHT_LIMIT);
  lights.set(shown.flat());
  return { moon: [view.width * MOON_PLACE, clock.night], lights };
};

export { glowOf };
