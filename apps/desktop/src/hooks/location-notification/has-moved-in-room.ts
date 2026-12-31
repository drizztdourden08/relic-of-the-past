/* @layer renderer-hud @kind logic */
import { hasPlaces } from '@rotp/game-data';
import type { GameUIState } from '@rotp/game-data';
import type { LocationTracker } from './location-tracker.type';

const hasMovedInRoom = ({ prevRoom }: LocationTracker, map: GameUIState['map'], prevMap: GameUIState['map']): boolean =>
  map !== prevMap && map.isIndoors && map.roomIndex === prevRoom && hasPlaces(prevRoom);

export { hasMovedInRoom };
