/* @layer bridge-wasm @kind logic */
import { clearFluteDigSpot } from './clear-flute-dig-spot';
import { setFluteDigSpot } from './set-flute-dig-spot';

const armFluteDigSpot = (position: number | undefined): void => {
  if (position === undefined) clearFluteDigSpot();
  else setFluteDigSpot(position);
};

export { armFluteDigSpot };
