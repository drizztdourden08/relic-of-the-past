/* @layer renderer-lib @kind constants */
import type { KeyboardSize } from '@drizztdourden08/tessera/composites';
import { KEY_ROWS, NUMPAD_ZONE } from './key-places.constants';
import type { KeyPlace } from './key-places.type';
import { placesOf } from './places-of';

const ALL_KEY_PLACES: ReadonlyMap<string, KeyPlace> = new Map(KEY_ROWS.flatMap(placesOf).map((place) => [place.code, place]));

const BLOCK_CODES: Readonly<Record<KeyboardSize, readonly string[]>> = {
  full: [...ALL_KEY_PLACES.keys()],
  tenkeyless: [...ALL_KEY_PLACES.keys()].filter((code) => !NUMPAD_ZONE.test(code)),
};

export { ALL_KEY_PLACES, BLOCK_CODES };
