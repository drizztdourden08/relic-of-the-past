/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { FactsPanelFact } from '@drizztdourden08/tessera/composites';
import { languageLabel } from '@app/views/DataManager/sub-components/language-label';
import { shownLanguage } from '@app/views/DataManager/sub-components/shown-language';
import { presetOptions } from '../ProfileCreateWizard.constants';
import type { ProfileLanguage } from '@app/views/DataManager/sub-components/profile-language.type';
import type { ProfileWizardValues } from '../ProfileCreateWizard.type';

const languageValue = (language: string | null | undefined, languages: ReadonlyArray<ProfileLanguage>, t: I18n['t']): string => {
  const code = shownLanguage(language);
  return languageLabel(code, t, languages.find((entry) => entry.code === code)?.name);
};

const profileRows = (
  { name, rom, preset, language, msuPack, palace }: ProfileWizardValues,
  languages: ReadonlyArray<ProfileLanguage>,
  t: I18n['t'],
): FactsPanelFact[] => [
  { label: t('wizards:profile.rows.name'), value: name.trim() },
  { label: t('wizards:profile.rows.rom'), value: rom, title: rom },
  { label: t('wizards:profile.rows.preset'), value: presetOptions(t).find((option) => option.value === preset)?.label ?? preset },
  { label: t('wizards:profile.rows.language'), value: languageValue(language, languages, t) },
  { label: t('wizards:profile.rows.msu'), value: msuPack || t('wizards:profile.none') },
  { label: t('wizards:profile.rows.palace'), value: palace ? t('wizards:profile.palace.label') : t('wizards:profile.none') },
];

export { profileRows };
