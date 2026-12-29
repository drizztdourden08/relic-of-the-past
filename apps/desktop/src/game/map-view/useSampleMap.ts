/* @layer renderer-lib @kind hook */
import { useEffect, useMemo, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { loadDungeonMap } from '@rotp/game-data';
import type { DungeonMap } from '@rotp/game-data';
import { log } from '@app/log-bus';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { sampleMap } from './sample-map';
import { SAMPLE_DUNGEON } from './sample-map.constants';

const useSampleMap = (): ReturnType<typeof sampleMap> | null => {
  const t = useT();
  const [map, setMap] = useState<DungeonMap | null>(null);

  useEffect(() => {
    loadDungeonMap(SAMPLE_DUNGEON).then(setMap)
      .catch((error: unknown) => log.app(`The sample map did not load: ${String(error)}`, 'warn'));
  }, []);

  return useMemo(() => map && sampleMap(map, useGameUIStore.getState().map, t('hud:map.not-seen')), [map, t]);
};

export { useSampleMap };
