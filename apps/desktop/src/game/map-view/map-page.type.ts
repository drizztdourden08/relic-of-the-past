/* @layer renderer-lib @kind types */
import type { DungeonMap, DungeonMapRoom, MapRoomView, MapState } from '@rotp/game-data';
import type { HudMenuData } from '@rotp/hud';
import type { HudMapView, MapBox } from '@app/compounds/HudMap';
import type { BossSpot, CellPoint, MapFacts } from './map-view.type';

interface FloorRoom {
  id: number;
  room: DungeonMapRoom;
  view: MapRoomView;
  corner: CellPoint;
  box: MapBox;
}

interface FloorPlan {
  map: DungeonMap;
  facts: MapFacts;
  floor: number;
  rooms: readonly FloorRoom[];
  boss: BossSpot | null;
  box: MapBox;
}

interface PageWish { room: number | null; zoom: number }

interface PagePlace { room: number; entrance: number }

interface MapPage {
  lists: HudMenuData['lists'];
  numbers: HudMenuData['numbers'];
  texts: HudMenuData['texts'];
  view: HudMapView | null;
}

interface PageWords {
  roomName: (room: DungeonMapRoom) => string;
  notSeen: string;
  dungeonName: string;
  floorName: (floor: number) => string;
}

interface PageInput {
  plan: FloorPlan;
  floors: readonly number[];
  place: PagePlace;
  wish: PageWish;
  words: PageWords;
  mapNow: () => MapState;
}

export type { FloorPlan, FloorRoom, MapPage, PageInput, PagePlace, PageWish, PageWords };
