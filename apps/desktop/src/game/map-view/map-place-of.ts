/* @layer renderer-lib @kind logic */
import { dungeonMapKeyOf, worldMapKeyOf } from '@rotp/game-data';
import type { MapState } from '@rotp/game-data';
import type { MapPlace } from './map-view.type';

const mapPlaceOf = ({ isIndoors, roomIndex, palaceIndex, overworldScreenIndex }: MapState): MapPlace => {
  if (!isIndoors) return { kind: 'outdoor', key: worldMapKeyOf(overworldScreenIndex) };
  const key = dungeonMapKeyOf(roomIndex, palaceIndex);
  return key === null ? { kind: 'interior', room: roomIndex } : { kind: 'dungeon', key, room: roomIndex };
};

export { mapPlaceOf };
