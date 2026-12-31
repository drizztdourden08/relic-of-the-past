/* @layer renderer-lib @kind logic */
import type { MapState, SpecialPlace } from '@rotp/game-data';
import { nameOfPlace } from './name-of-place';
import { screenHere } from './screen-here';

const placeNameOf = (map: MapState, special: SpecialPlace | null): string => nameOfPlace(screenHere(map, special), special);

export { placeNameOf };
