/* @layer renderer-lib @kind constants */
import type { KeyboardSize } from '@drizztdourden08/tessera/composites';
import type { KeyPlace } from './key-places.type';
import { placesOf } from './places-of';

const ALL_KEY_PLACES: ReadonlyMap<string, KeyPlace> = new Map(placesOf('full').map((place) => [place.code, place]));

const BLOCK_CODES: Readonly<Record<KeyboardSize, readonly string[]>> = {
  full: placesOf('full').map(({ code }) => code),
  tenkeyless: placesOf('tenkeyless').map(({ code }) => code),
};

export { ALL_KEY_PLACES, BLOCK_CODES };
