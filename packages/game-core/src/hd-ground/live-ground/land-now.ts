/* @layer bridge-wasm @kind logic */
import type { CoreLightFrame, CoreRoom } from '../../shadow-casting/core-frame';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { AREA_PX, NO_AREA, ROOM_GRID } from '../../shadow-casting/live-scene/live-scene.constants';
import { ROOM_KEYS } from './live-ground.constants';
import type { LandNow } from './live-ground.type';
import { shownTiles } from './shown-tiles';

const roomLand = ({ index, tiles }: CoreRoom): LandNow => ({
  key: ROOM_KEYS + index, isRoom: true, home: [(index % ROOM_GRID) * AREA_PX, Math.floor(index / ROOM_GRID) * AREA_PX], tiles,
});

const landNow = ({ room, area, tiles }: CoreLightFrame): LandNow | null => {
  if (room) return roomLand(room);
  return area === NO_AREA ? null : { key: area, isRoom: false, home: areaHome(area), tiles: () => shownTiles(tiles()) };
};

export { landNow };
