/* @layer renderer-app @kind logic */
import { captureGameFrameBlob } from '@rotp/game-core';
import { saveMusicPosition } from '@app/game/msu-save-glue';
import { captureTimedState } from '@app/game/run';
import * as savesStore from '@app/storage/saves-store';
import type { SaveAnswer, SaveRequest } from './save-state.type';

const writeNamedSave = async ({ profileId, name, overwrite }: SaveRequest): Promise<SaveAnswer> => {
  const state = captureTimedState();
  if (!state) return { ok: false, error: 'no state was saved: check that a game is loaded and that the profile allows save states' };
  const key = name.toLowerCase();
  const old = (await savesStore.listNormalSaves(profileId)).find((save) => save.name.toLowerCase() === key);
  if (old && !overwrite) {
    return { ok: false, error: `a save named "${old.name}" exists, so nothing was saved: pass overwrite:true or another name` };
  }
  const picture = await (await captureGameFrameBlob())?.arrayBuffer();
  const saved = old
    ? await savesStore.overwriteNormalSave(profileId, old.id, state, picture)
    : await savesStore.createNormalSave(profileId, name, state, picture);
  if (!saved) return { ok: false, error: `the save "${name}" could not be written` };
  await saveMusicPosition(profileId, 'normal', saved.id);
  return { ok: true, name: saved.name, id: saved.id, replaced: old !== undefined, picture: picture !== undefined };
};

export { writeNamedSave };
