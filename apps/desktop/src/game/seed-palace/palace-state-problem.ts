/* @layer renderer-lib @kind logic */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import { stateRoom } from '@rotp/game-core';
import type { PalaceHere } from './palace-here.type';
import { FIRST_PALACE_ROOM, STATE_FILES_MISSING, STATE_PALACE_OFF, STATE_VANILLA_SAFE } from './seed-palace.constants';

const isPalaceState = (state: ArrayBuffer): boolean => (stateRoom(state) ?? 0) >= FIRST_PALACE_ROOM;

const palaceStateProblem = (state: ArrayBuffer, { hasFiles, isOn, isVanillaSafe }: PalaceHere): Message | null => {
  if ((hasFiles && isOn) || !isPalaceState(state)) return null;
  if (!hasFiles) return STATE_FILES_MISSING;
  return isVanillaSafe ? STATE_VANILLA_SAFE : STATE_PALACE_OFF;
};

export { palaceStateProblem };
