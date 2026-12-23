/* @layer renderer-app @kind logic */
import { GAME_ROM_LANGUAGE } from '@rotp/asset-extraction';
import { loadPackNames } from '@rotp/languages';
import { getLanguageSet } from '@app/storage/languages-store';
import { platformFiles } from '@app/storage/platform-files';
import { NO_NAMES } from './active-names';
import type { ActiveNames } from './active-names';
import { buildActiveNames } from './build-active-names';

type ActiveNamesSource = { locale: string; language: string | undefined; namePacks: readonly string[] };

const loadActiveNames = async ({ locale, language, namePacks }: ActiveNamesSource): Promise<ActiveNames> => {
  if (namePacks.length === 0) return NO_NAMES;
  try {
    const packs = await loadPackNames(platformFiles(), [...namePacks]);
    if (packs.length === 0) return NO_NAMES;
    const set = await getLanguageSet(language ?? GAME_ROM_LANGUAGE).catch(() => null);
    return buildActiveNames(locale, set ?? null, packs);
  } catch {
    return NO_NAMES;
  }
};

export { loadActiveNames };
