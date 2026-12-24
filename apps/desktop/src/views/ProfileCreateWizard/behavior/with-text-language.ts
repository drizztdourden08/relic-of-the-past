/* @layer renderer-components @kind logic */
import { GAME_ROM_LANGUAGE } from '@rotp/asset-extraction';
import { sameLanguage } from '@rotp/languages';
import type { ProfileLanguage } from '@app/views/DataManager/sub-components/profile-language.type';
import type { ProfileWizardValues, TextLanguageContext } from '../ProfileCreateWizard.type';

const isAvailable = (code: string, languages: readonly ProfileLanguage[]): boolean =>
  code === GAME_ROM_LANGUAGE || languages.some((language) => language.code === code && !language.locked);

// The stored value holds only a choice made by hand. An empty one follows the ROM, and stays empty when the ROM is English.
const withTextLanguage = (values: ProfileWizardValues, { romLanguage, languages }: TextLanguageContext): ProfileWizardValues => {
  if (isAvailable(values.language, languages)) return values;
  const follows = romLanguage !== null && !sameLanguage(romLanguage, GAME_ROM_LANGUAGE) && isAvailable(romLanguage, languages);
  return { ...values, language: follows ? romLanguage : '' };
};

export { withTextLanguage };
