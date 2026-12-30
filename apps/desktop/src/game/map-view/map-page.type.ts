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

interface PageWish { room: number | null; centre?: number | null; look?: CellPoint | null; zoom: number }

interface PageMoves {
  moveBy: (x: number, y: number) => void;
  zoomBy: (factor: number, at?: CellPoint) => void;
}

interface PagePlace { room: number; entrance: number }

interface MapPage {
  lists: HudMenuData['lists'];
  numbers: HudMenuData['numbers'];
  texts: HudMenuData['texts'];
  view: HudMapView | null;
  moves?: PageMoves;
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

export type { FloorPlan, FloorRoom, MapPage, PageInput, PageMoves, PagePlace, PageWish, PageWords };
