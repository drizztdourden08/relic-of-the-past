/* @layer renderer-hud @kind logic */
import { GAME_ROM_LANGUAGE } from '@rotp/asset-extraction';
import { layerNames, loadPackNames, menuNames, nameCatalog, rulesFor, setHasChangedName } from '@rotp/languages';
import type { LanguageSet, NameTable } from '@rotp/languages';
import { listProfiles } from '@app/storage/profile-store';
import { getLanguageSet } from '@app/storage/languages-store';
import { platformFiles } from '@app/storage/platform-files';

type ProfileText = { languageId: string; namePacks: string[] };

const textByProfile = new Map<string, Promise<ProfileText | null>>();
const tableByText = new Map<string, Promise<NameTable | null>>();

const readProfileText = (profileId: string): Promise<ProfileText | null> => {
  const cached = textByProfile.get(profileId);
  if (cached) return cached;
  const pending = listProfiles()
    .then((profiles) => {
      const profile = profiles.find((one) => one.id === profileId);
      return { languageId: profile?.language ?? GAME_ROM_LANGUAGE, namePacks: profile?.namePacks ?? [] };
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

const readTable = ({ languageId, namePacks }: ProfileText): Promise<NameTable | null> => {
  const key = [languageId, ...namePacks].join('\n');
  const cached = tableByText.get(key);
  if (cached) return cached;
  const pending = getLanguageSet(languageId)
    .then((set) => (set ? withPackNames(set, namePacks) : null))
    .catch(() => null);
  tableByText.set(key, pending);
  return pending;
};

const loadNameTable = async (profileId: string | null): Promise<NameTable | null> => {
  if (!profileId) return null;
  const text = await readProfileText(profileId);
  return text ? readTable(text) : null;
};

export { loadNameTable };
