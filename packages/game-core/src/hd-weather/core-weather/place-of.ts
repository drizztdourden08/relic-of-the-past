/* @layer bridge-wasm @kind logic */
import type { ShowerPlace } from '../showers/showers.type';
import { INDOORS, PLACES } from './core-weather.constants';

const placeOf = (place: number, area: number): ShowerPlace => {
  const named = PLACES[place] ?? 'elsewhere';
  return area === INDOORS && named !== 'nearDoor' ? 'elsewhere' : named;
};

export { placeOf };
