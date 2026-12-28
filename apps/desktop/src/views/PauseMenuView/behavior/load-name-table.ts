/* @layer renderer-hud @kind logic */
import {
  layerNames, loadPackNames, menuNames, nameCatalog, originalMenuNames, rulesFor, setHasChangedName, withoutMisreadNames,
} from '@rotp/languages';
import type { LanguageSet, NameTable } from '@rotp/languages';
import { playedLanguage } from '@app/profiles/played-language';
import { listProfiles } from '@app/storage/profile-store';
import { getLanguageSet } from '@app/storage/languages-store';
import { platformFiles } from '@app/storage/platform-files';
import { PAUSE_NAMES_GROUP } from '../PauseMenuView.constants';
import type { SetPauseNames } from '../PauseMenuView.type';
import type { ProfileText } from './load-name-table.type';
import { nameTableCache } from './name-table-cache';

const readProfileText = (profileId: string): Promise<ProfileText | null> => {
  const { textByProfile } = nameTableCache;
  const cached = textByProfile.get(profileId);
  if (cached) return cached;
  const pending = listProfiles()
    .then((profiles) => {
      const profile = profiles.find((one) => one.id === profileId);
      return { languageId: playedLanguage(profile?.language), namePacks: profile?.namePacks ?? [] };
    })
    .catch(() => null);
  textByProfile.set(profileId, pending);
  return pending;
};

const withPackNames = async (set: LanguageSet, namePacks: string[]): Promise<NameTable> => {
  const renamed = setHasChangedName(set);
  if (namePacks.length === 0 && !renamed) return set.names;
  try {
    const packs = namePacks.length === 0 ? [] : await loadPackNames(platformFiles(), namePacks);
    if (packs.length === 0 && !renamed) return set.names;
    return menuNames(set.names, layerNames({ catalog: nameCatalog.all(), set, packs }), rulesFor(set.base));
  } catch {
    return set.names;
  }
};

const readSetNames = async (set: LanguageSet, namePacks: string[]): Promise<SetPauseNames> => ({
  table: withoutMisreadNames(await withPackNames(set, namePacks)),
  original: originalMenuNames(set.base),
  typed: set.text?.[PAUSE_NAMES_GROUP] ?? {},
});

const readNames = ({ languageId, namePacks }: ProfileText): Promise<SetPauseNames | null> => {
  const { namesByText } = nameTableCache;
  const key = [languageId, ...namePacks].join('\n');
  const cached = namesByText.get(key);
  if (cached) return cached;
  const pending = getLanguageSet(languageId)
    .then((set) => (set ? readSetNames(set, namePacks) : null))
    .catch(() => null);
  namesByText.set(key, pending);
  return pending;
};

const loadNameTable = async (profileId: string | null): Promise<SetPauseNames | null> => {
  if (!profileId) return null;
  const text = await readProfileText(profileId);
  return text ? readNames(text) : null;
};

export { loadNameTable };
