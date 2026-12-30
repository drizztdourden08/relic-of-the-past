/* @layer renderer-lib @kind hook */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { useShallow } from 'zustand/react/shallow';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import { useMapPageStore } from '@app/stores/map-page-store';
import { mapPage } from './map-page';
import { mapPlaceOf } from './map-place-of';
import { pageMoves } from './page-moves';
import { pageWords } from './page-words';
import { useMapFacts } from './useMapFacts';
import { useMapFile } from './useMapFile';
import { usePageFloor } from './usePageFloor';
import type { MapPage } from './map-page.type';

const useMapPage = (): MapPage | null => {
  const t = useT();
  const isOn = useHudSettingsStore((s) => s.hasOwnMaps);
  const place = useGameUIStore(useShallow((s) => mapPlaceOf(s.map)));
  const entrance = useGameUIStore((s) => s.map.whichEntrance);
  const dungeon = isOn && place.kind === 'dungeon' ? place : null;
  const facts = useMapFacts(dungeon !== null);
  const file = useMapFile(facts ? dungeon : null);
  const { room, centre, look, zoom } = useMapPageStore();
  const { floors, plan } = usePageFloor(file?.kind === 'dungeon' ? file.map : null, dungeon?.room ?? null, facts);

  return useMemo(() => (plan && dungeon ? {
    ...mapPage({
      plan, floors, place: { room: dungeon.room, entrance }, wish: { room, centre, look, zoom },
      words: pageWords(plan.map, dungeon.room, t), mapNow: () => useGameUIStore.getState().map,
    }),
    moves: pageMoves(plan),
  } : null), [centre, dungeon, entrance, floors, look, plan, room, t, zoom]);
};

export { useMapPage };
