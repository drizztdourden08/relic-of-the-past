/* @layer bridge-wasm @kind logic */
import { areaRect } from '../places/area-rect';
import { SCREEN } from '../places/places.constants';

const screensOf = (areas: readonly number[]): number =>
  areas.map(areaRect).reduce((sum, { width, height }) => sum + (width * height) / (SCREEN * SCREEN), 0);

export { screensOf };
