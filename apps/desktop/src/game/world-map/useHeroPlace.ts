/* @layer renderer-lib @kind hook */
import { useEffect, useState } from 'react';
import { loadWorldMap } from '@rotp/game-data';
import type { OutdoorPlace, WorldMapFacts } from '@rotp/game-core';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { entrancePlace } from './entrance-place';

const useHeroPlace = (facts: WorldMapFacts | null): OutdoorPlace | null => {
  const entrance = useGameUIStore((s) => s.map.whichEntrance);
  const isUnknown = facts !== null && facts.hero === null;
  const [door, setDoor] = useState<{ entrance: number; place: OutdoorPlace | null } | null>(null);

  useEffect(() => {
    if (!isUnknown) return undefined;
    let isLive = true;
    void Promise.all([loadWorldMap('light'), loadWorldMap('dark')]).then(([light, dark]) => {
      const place = entrancePlace(light, 'light', entrance) ?? entrancePlace(dark, 'dark', entrance);
      if (isLive) setDoor({ entrance, place });
    });
    return () => { isLive = false; };
  }, [entrance, isUnknown]);

  return facts?.hero ?? (door?.entrance === entrance ? door.place : null);
};

export { useHeroPlace };
