/* @layer bridge-wasm @kind logic */
import type { DoorInputs } from '../../shadow-casting/doors/doors.type';
import type { AirFrame } from '../weather-renderer';

const airOf = ({ places, view, drawnBox, goesOn }: DoorInputs): AirFrame => {
  const place = places.at(-1)?.place;
  return { world: place ? [place.left + place.home[0], place.top + place.home[1]] : [0, 0], size: view, drawnBox, goesOn };
};

export { airOf };
