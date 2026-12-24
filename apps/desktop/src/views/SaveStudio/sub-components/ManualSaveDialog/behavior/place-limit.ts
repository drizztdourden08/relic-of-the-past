/* @layer renderer-components @kind logic */
import { all } from '@rotp/game-data';
import { OVERWORLD_AREA_PX, ROOM_PX, UNIT_PX } from '../ManualSaveDialog.constants';
import type { ManualForm } from '../ManualSaveDialog.type';

const placeLimit = ({ screenId, mode }: Pick<ManualForm, 'screenId' | 'mode'>): number => {
  const outdoors = all('screen').find(({ id }) => id === screenId)?.kind === 'overworld';
  return (outdoors ? OVERWORLD_AREA_PX : ROOM_PX) / UNIT_PX[mode] - 1;
};

export { placeLimit };
