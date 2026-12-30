/* @layer bridge-wasm @kind logic */
import type { AirPass, MakePass } from '../../shadow-casting/doors/doors.type';
import { createPass } from '../../shadow-casting/gl-passes';
import { mistFrag } from '../weather-gl';
import { weatherNow } from '../weather-now';
import { drawMist } from '../weather-renderer';
import { createWoodsTextures } from '../woods';
import { worldOf } from './world-of';

const makeMistAir: MakePass<AirPass> = (gl, quad) => {
  const pass = createPass(gl, quad, mistFrag(true));
  if (!pass) return null;
  const own = createWoodsTextures(gl);
  return {
    isNeeded: ({ time }) => weatherNow.at(time).mist > 0,
    draw: (inputs) => {
      const { time, view, strength, mask, lit, places } = inputs, place = places.at(-1)?.place;
      const feet = (place?.casts ?? []).map(({ number, foot }) => ({ number, row: foot - (place?.top ?? 0) }));
      weatherNow.markLit(time, strength);
      drawMist(pass, weatherNow.at(time), { gl, world: worldOf(inputs), size: view, share: strength, mask, lit, own, feet });
    },
    dispose: () => {
      own.dispose();
      pass.dispose();
    },
  };
};

export { makeMistAir };
