/* @layer renderer-lib @kind hook */
import { useEffect, useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { useShallow } from 'zustand/react/shallow';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import { useMapPageStore } from '@app/stores/map-page-store';
import { floorPlan } from './floor-plan';
import { knownFloors } from './known-floors';
import { mapPage } from './map-page';
import { mapPlaceOf } from './map-place-of';
import { pageWords } from './page-words';
import { useMapFacts } from './useMapFacts';
import { useMapFile } from './useMapFile';
import type { MapPage } from './map-page.type';

const useMapPage = (): MapPage | null => {
  const t = useT();
  const isOn = useHudSettingsStore((s) => s.hasOwnMaps);
  const place = useGameUIStore(useShallow((s) => mapPlaceOf(s.map)));
  const entrance = useGameUIStore((s) => s.map.whichEntrance);
  const dungeon = isOn && place.kind === 'dungeon' ? place : null;
  const facts = useMapFacts(dungeon !== null);
  const file = useMapFile(facts ? dungeon : null);
  const { floor: asked, room, zoom, noteShown } = useMapPageStore();
  const map = file?.kind === 'dungeon' ? file.map : null;
  const own = map && dungeon ? map.rooms[dungeon.room]?.floor ?? 0 : 0;
  const floors = useMemo(() => (map && facts ? knownFloors(map, own, facts) : []), [facts, map, own]);
  const floor = asked !== null && floors.includes(asked) ? asked : own;
  const plan = useMemo(() => (map && facts ? floorPlan(map, floor, facts) : null), [facts, floor, map]);

  useEffect(() => noteShown({ floor, floors }), [floor, floors, noteShown]);

  return useMemo(() => (plan && dungeon ? mapPage({
    plan, floors, place: { room: dungeon.room, entrance }, wish: { room, zoom },
    words: pageWords(plan.map, dungeon.room, t('hud:map.not-seen')), mapNow: () => useGameUIStore.getState().map,
  }) : null), [dungeon, entrance, floors, plan, room, t, zoom]);
};

export { useMapPage };
