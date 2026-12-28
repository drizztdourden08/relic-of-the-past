/* @layer renderer-hooks @kind hook */
import { useMemo } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { allRoomPatches } from '@rotp/game-data';
import { BUILDING_NAMES } from '../sprite-pack-host.constants';
import type { StudioBuilding } from '../sprite-pack-host.type';

const useStudioBuildings = (): StudioBuilding[] => {
  const text = useText();

  return useMemo(() => allRoomPatches().map(({ id, name, screen }) => {
    const key = BUILDING_NAMES[id];
    return { id, name: key ? text(msg(key)) : name, screens: [screen] };
  }), [text]);
};

export { useStudioBuildings };
