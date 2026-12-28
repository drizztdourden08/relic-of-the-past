/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { GAME_ROM_LANGUAGE } from '@rotp/asset-extraction';
import { languageLabel } from './language-label';
import { languageLockReason } from './language-lock-reason';
import { SOURCE_RANK } from './language-options.constants';
import type { LanguageOption } from './language-options.type';
import type { ProfileLanguage } from './profile-language.type';

const optionOf = (language: ProfileLanguage, t: I18n['t']): LanguageOption => {
  const { code, name, source, base } = language;
  const reason = languageLockReason(language, t);
  return {
    value: code,
    label: name,
    description: reason ?? t(`data-manager:language-choice.source.${source}`, { base: languageLabel(base, t) }),
    ...(reason === null ? {} : { disabled: reason }),
  };
};

const rankOf = ({ code, source }: ProfileLanguage): number => (code === GAME_ROM_LANGUAGE ? -1 : SOURCE_RANK[source]);

const languageOptions = (languages: ReadonlyArray<ProfileLanguage>, t: I18n['t']): LanguageOption[] => {
  const options = [...languages]
    .sort((a, b) => rankOf(a) - rankOf(b) || a.name.localeCompare(b.name))
    .map((language) => optionOf(language, t));
  if (languages.some(({ code }) => code === GAME_ROM_LANGUAGE)) return options;
  return [{ value: GAME_ROM_LANGUAGE, label: languageLabel(GAME_ROM_LANGUAGE, t) }, ...options];
};

export { languageOptions };
