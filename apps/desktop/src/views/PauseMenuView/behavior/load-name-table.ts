/* @layer renderer-hud @kind logic */
import { GAME_ROM_LANGUAGE } from '@rotp/asset-extraction';
import { listProfiles } from '@app/storage/profile-store';
import { getLanguageSet } from '@app/storage/languages-store';
import { PAUSE_NAMES_GROUP } from '../PauseMenuView.constants';
import type { SetPauseNames } from '../PauseMenuView.type';

const languageIdByProfile = new Map<string, Promise<string | null>>();
const namesByLanguageId = new Map<string, Promise<SetPauseNames | null>>();

const readLanguageId = (profileId: string): Promise<string | null> => {
  const cached = languageIdByProfile.get(profileId);
  if (cached) return cached;
  const pending = listProfiles()
    .then((profiles) => profiles.find((profile) => profile.id === profileId)?.language ?? GAME_ROM_LANGUAGE)
    .catch(() => null);
  languageIdByProfile.set(profileId, pending);
  return pending;
};

const readNames = (languageId: string): Promise<SetPauseNames | null> => {
  const cached = namesByLanguageId.get(languageId);
  if (cached) return cached;
  const pending = getLanguageSet(languageId)
    .then((set) => (set ? { table: set.names, typed: set.text?.[PAUSE_NAMES_GROUP] ?? {} } : null))
    .catch(() => null);
  namesByLanguageId.set(languageId, pending);
  return pending;
};

const loadNameTable = async (profileId: string | null): Promise<SetPauseNames | null> => {
  if (!profileId) return null;
  const languageId = await readLanguageId(profileId);
  return languageId ? readNames(languageId) : null;
};

export { loadNameTable };
