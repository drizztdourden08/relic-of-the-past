/* @layer bridge-wasm @kind logic */
import { screenForGameId } from '@rotp/game-data';
import type { ScreenRecord } from '@rotp/game-data';
import { SPECIAL_SCREEN_MIN } from './overworld-screens.constants';
import { specialAreaOf } from './special-area-of';

const overworldRecord = (index: number): ScreenRecord | undefined => {
  const screen = index < SPECIAL_SCREEN_MIN ? index : specialAreaOf(index)?.record;
  return screen === undefined || screen === null ? undefined : screenForGameId({ kind: 'overworld', screen });
};

export { overworldRecord };
