/* @layer renderer-app @kind logic */
import { loadPackNames } from '@rotp/languages';
import { playedLanguage } from '@app/profiles/played-language';
import { getLanguageSet } from '@app/storage/languages-store';
import { platformFiles } from '@app/storage/platform-files';
import { NO_NAMES } from './active-names.constants';
import type { ActiveNames, ActiveNamesSource } from './record-text.type';
import { buildActiveNames } from './build-active-names';

const loadActiveNames = async ({ locale, language, namePacks, originalOf }: ActiveNamesSource): Promise<ActiveNames> => {
  if (namePacks.length === 0) return NO_NAMES;
  try {
    const packs = await loadPackNames(platformFiles(), [...namePacks]);
    if (packs.length === 0) return NO_NAMES;
    const set = await getLanguageSet(playedLanguage(language)).catch(() => null);
    return buildActiveNames({ locale, set: set ?? null, packs, originalOf });
  } catch {
    return NO_NAMES;
  }
};

export { loadActiveNames };
