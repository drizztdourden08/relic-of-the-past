/* @layer renderer-lib @kind logic */
import type { DungeonMap, MapState } from '@rotp/game-data';
import type { HudMapView } from '@app/compounds/HudMap';
import { aroundView } from './around-view';
import { floorPlan } from './floor-plan';
import { mapPage } from './map-page';
import { pageWords } from './page-words';
import { SAMPLE_ENTRANCE, SAMPLE_ROOM, SAMPLE_SPOT } from './sample-map.constants';
import type { MapPage } from './map-page.type';
import type { MapFacts, MapSignGroup } from './map-view.type';

const EVERY_SIGN: ReadonlySet<MapSignGroup> = new Set(['doors', 'caves', 'stairs', 'chests']);

const KNOWN: MapFacts = {
  save: { roomWord: (room) => (room >= SAMPLE_ROOM.lastUnseen ? 0xf : 0), areaFlags: () => 0, isScreenVisited: () => true, isSeen: () => true },
  itemsOf: () => ({ map: true, compass: true, bigKey: false }),
};

const sampleMap = (map: DungeonMap, now: MapState, notSeen: string): { around: HudMapView; page: MapPage } => {
  const pose = (): ReturnType<HudMapView['pose']> => SAMPLE_SPOT;
  const place = { room: SAMPLE_ROOM.here, entrance: SAMPLE_ENTRANCE };
  const plan = floorPlan(map, 0, KNOWN);
  const page = mapPage({
    plan, floors: map.floors.map((_, index) => index), place, wish: { room: place.room, zoom: 1 },
    words: pageWords(map, place.room, notSeen), mapNow: () => now,
  });
  const scene = { place: { kind: 'dungeon', key: map.key, room: place.room }, file: { kind: 'dungeon', map }, facts: KNOWN, signs: EVERY_SIGN } as const;
  return { around: { ...aroundView(scene), pose }, page: { ...page, view: page.view && { ...page.view, pose } } };
};

export { sampleMap };
