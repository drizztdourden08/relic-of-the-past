/* @layer bridge-wasm @kind logic */
import { colorOnCast } from './color-on-cast';
import { lightAt } from './light-at';
import { placeLights } from './place-lights';
import { CAST_LIMIT } from './renderer.constants';
import type { FrameLight } from './frame-light.type';
import type { ShownPlace } from './renderer.type';

const castLights = (part: ShownPlace, moving: readonly FrameLight[]): Float32Array => {
  const list = new Float32Array((CAST_LIMIT + 1) * 4);
  const lights = placeLights(part, moving, 0).filter(({ isFixed }) => !isFixed);
  for (const cast of part.place.casts) {
    const sum: [number, number, number, number] = [0, 0, 0, 0];
    for (const light of lights) {
      const share = lightAt(part.scene, cast, light);
      if (light.isItself && light.carrier === cast.number) sum[3] = 1;
      for (const [at, value] of colorOnCast(light, cast.number).entries()) sum[at] = (sum[at] ?? 0) + value * share;
    }
    list.set(sum, cast.number * 4);
  }
  return list;
};

export { castLights };
