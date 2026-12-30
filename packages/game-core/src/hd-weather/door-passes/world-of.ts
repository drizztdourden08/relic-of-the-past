/* @layer bridge-wasm @kind logic */
import type { DoorInputs } from '../../shadow-casting/doors/doors.type';

const worldOf = ({ places }: DoorInputs): readonly [x: number, y: number] => {
  const place = places.at(-1)?.place;
  return place ? [place.left + place.home[0], place.top + place.home[1]] : [0, 0];
};

export { worldOf };
