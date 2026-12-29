/* @layer renderer-lib @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { DungeonMap, MapState } from '@rotp/game-data';
import type { HudMapView } from '@app/compounds/HudMap';
import { aroundView } from './around-view';
import { floorPlan } from './floor-plan';
import { mapPage } from './map-page';
import { pageWords } from './page-words';
import { EVERY_SIGN, SAMPLE_ENTRANCE, SAMPLE_FACTS, SAMPLE_ROOM, SAMPLE_SPOT } from './sample-map.constants';
import type { MapPage } from './map-page.type';

const sampleMap = (map: DungeonMap, now: MapState, t: I18n['t']): { around: HudMapView; page: MapPage } => {
  const pose = (): ReturnType<HudMapView['pose']> => SAMPLE_SPOT;
  const place = { room: SAMPLE_ROOM.here, entrance: SAMPLE_ENTRANCE };
  const plan = floorPlan(map, 0, SAMPLE_FACTS);
  const page = mapPage({
    plan, floors: map.floors.map((_, index) => index), place, wish: { room: place.room, zoom: 1 },
    words: pageWords(map, place.room, t), mapNow: () => now,
  });
  const scene = { place: { kind: 'dungeon', key: map.key, room: place.room }, file: { kind: 'dungeon', map }, facts: SAMPLE_FACTS, signs: EVERY_SIGN } as const;
  return { around: { ...aroundView(scene), pose }, page: { ...page, view: page.view && { ...page.view, pose } } };
};

export { sampleMap };
