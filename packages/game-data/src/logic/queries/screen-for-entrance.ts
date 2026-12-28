/* @layer shared-game @kind logic */
import type { ScreenRecord } from '../../data';
import { getScreenLookup } from './detection';

const screenForEntrance = (entranceId: number, roomIndex: number): ScreenRecord | undefined => {
  const screens = (getScreenLookup().byEntranceId.get(entranceId) ?? []).filter(({ gameId }) => gameId.roomIndex === roomIndex);
  return screens.length === 1 ? screens[0] : undefined;
};

export { screenForEntrance };
