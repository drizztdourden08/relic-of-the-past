/* @layer bridge-wasm @kind logic */
import type { ShowerPlace, ShowerState } from '../showers';
import { flashOf, NO_FLASH } from '../storm';
import type { Flash } from '../storm';
import { FRAMES_PER_MS } from './weather-now.constants';

const showerFlash = (place: ShowerPlace, { bolt }: ShowerState, isGentle: boolean): Flash =>
  (place === 'open' && bolt ? flashOf({ last: bolt.since * FRAMES_PER_MS, round: bolt.round }, isGentle) : NO_FLASH);

export { showerFlash };
