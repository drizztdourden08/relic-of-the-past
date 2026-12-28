/* @layer renderer-components @kind logic */
import { GAME_ROM_LANGUAGE } from '@rotp/asset-extraction';
import { sameLanguage } from '@rotp/languages';
import type { ProfileLanguage } from '@app/views/DataManager/sub-components/profile-language.type';
import type { ProfileWizardValues, TextLanguageContext } from '../ProfileCreateWizard.type';

const isAvailable = (code: string, languages: readonly ProfileLanguage[]): boolean =>
  code === GAME_ROM_LANGUAGE || languages.some((language) => language.code === code && language.lock === null);

const languageFollowingRom = ({ romLanguage, languages }: TextLanguageContext): string => {
  if (romLanguage === null || sameLanguage(romLanguage, GAME_ROM_LANGUAGE)) return '';
  return isAvailable(romLanguage, languages) ? romLanguage : '';
};

const withTextLanguage = (values: ProfileWizardValues, context: TextLanguageContext): ProfileWizardValues => {
  const isChosenByHand = isAvailable(values.language, context.languages);
  return isChosenByHand ? values : { ...values, language: languageFollowingRom(context) };
};

export { withTextLanguage };
