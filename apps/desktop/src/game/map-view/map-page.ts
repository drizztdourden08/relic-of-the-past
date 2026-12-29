/* @layer renderer-lib @kind logic */
import type { HudMenuEntry } from '@rotp/hud';
import type { MapPose } from '@app/compounds/HudMap';
import { chestCount } from './chest-count';
import { floorDoors } from './floor-doors';
import { floorMarks } from './floor-marks';
import { pageCamera } from './page-camera';
import { poseOf } from './pose-of';
import { roomEntry } from './room-entry';
import { FLOOR_ENTRY } from './map-page.constants';
import type { FloorPlan, MapPage, PageInput, PagePlace } from './map-page.type';

const floorEntries = ({ map, floor }: FloorPlan, floors: readonly number[], place: PagePlace): HudMenuEntry[] => floors.map((index) => ({
  id: `${FLOOR_ENTRY}${index}`,
  numbers: { on_map: 1, owned: 1, active: index === floor ? 1 : 0, here: map.rooms[place.room]?.floor === index ? 1 : 0 },
  texts: { name: map.floors[index] ?? '', text: '' },
})).reverse();

const mapPage = ({ plan, floors, place, wish, words, mapNow }: PageInput): MapPage => {
  const { map, facts, floor, rooms, box } = plan;
  const camera = pageCamera(plan, wish);
  const chests = chestCount(plan);
  const doors = floorDoors(plan, place);
  const heroPose = (): MapPose | null => (map.rooms[place.room]?.floor === floor ? poseOf(mapNow(), { kind: 'dungeon', map }) : null);
  return {
    lists: { 'map-rooms': rooms.map((room) => roomEntry(room, doors, place, words)), 'map-floors': floorEntries(plan, floors, place) },
    numbers: {
      map_ready: 1, map_floors: floors.length, map_x: camera.x, map_y: camera.y, map_width: box.w, map_height: box.h, map_zoom: camera.zoom,
      has_compass: facts.itemsOf(map.palaceIndex).compass ? 1 : 0,
      dungeon_chests: chests.all, dungeon_chests_open: chests.open,
    },
    texts: { floor_name: map.floors[floor] ?? '', dungeon_name: words.dungeonName },
    view: {
      pieces: rooms.map(({ id, view, corner }) => ({ key: `${map.key}:${id}`, ...corner, rows: view.rows, focus: id === wish.room })),
      marks: floorMarks(plan), doors, pose: heroPose, box, camera,
    },
  };
};

export { mapPage };
