/* @layer bridge-wasm @kind logic */
import type { AirPass, MakePass } from '../../shadow-casting/doors/doors.type';
import { createCrownRoof } from '../crown-roof';
import { weatherNow } from '../weather-now';
import { airOf } from './air-of';

const makeCrownAir: MakePass<AirPass> = (gl, quad) => {
  const roof = createCrownRoof(gl, quad, 'linear');
  return roof && {
    isNeeded: ({ time }) => weatherNow.at(time).canopy > 0,
    draw: (inputs) => {
      const { time, strength, mask, lit } = inputs;
      weatherNow.markLit(time, strength);
      roof.draw(weatherNow.at(time), { ...airOf(inputs), share: strength, mask, lit });
    },
    dispose: roof.dispose,
  };
};

export { makeCrownAir };
