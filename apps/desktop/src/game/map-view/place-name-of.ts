/* @layer renderer-lib @kind logic */
import type { ScreenQuery, SpecialPlace } from '@rotp/game-data';
import { nameOfPlace } from './name-of-place';
import { screenHere } from './screen-here';

const placeNameOf = (query: ScreenQuery, special: SpecialPlace | null): string => nameOfPlace(screenHere(query, special), special);

export { placeNameOf };
