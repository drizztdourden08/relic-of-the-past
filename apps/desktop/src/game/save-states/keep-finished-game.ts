/* @layer renderer-lib @kind logic */
import { answerNewGame, getProfileId } from '@rotp/game-core';
import { log } from '../../log-bus';
import * as savesStore from '../../storage/saves-store';
import { saveMusicPosition } from '../msu-save-glue';
import { captureTimedState } from '../run';

const writeCopy = async (name: string): Promise<boolean> => {
  const profileId = getProfileId(), state = captureTimedState();
  if (profileId === null || state === null) return false;
  const saved = await savesStore.createNormalSave(profileId, name, state);
  await saveMusicPosition(profileId, 'normal', saved.id);
  return true;
};

const keepFinishedGame = async (name: string): Promise<void> => {
  const isKept = await writeCopy(name).catch((err: unknown) => {
    log.error(`The copy of the finished game could not be written: ${err instanceof Error ? err.message : String(err)}`);
    return false;
  });
  answerNewGame(isKept);
};

export { keepFinishedGame };
