/* @layer bridge-wasm @kind logic */
import type { DoorInputs } from '../../shadow-casting/doors/doors.type';
import type { ShoreBox } from '../../land-end';
import type { AirFrame } from '../weather-renderer';

const airOf = ({ places, view, drawnBox, goesOn }: DoorInputs): AirFrame => {
  const place = places.at(-1)?.place, here = places.filter(({ isGone }) => !isGone);
  const shores = here.map(({ scene, place: { left, top } }): ShoreBox => [-left, -top, scene.width - left, scene.height - top]);
  return { world: place ? [place.left + place.home[0], place.top + place.home[1]] : [0, 0], size: view, drawnBox, goesOn, shores };
};

export { airOf };
