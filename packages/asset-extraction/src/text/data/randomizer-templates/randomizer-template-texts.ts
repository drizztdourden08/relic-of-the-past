/* @layer shared-asset-extraction @kind logic */
import { RANDOMIZER_DIALOGUE_TEMPLATES } from './randomizer-templates.constants';
import { TEMPLATE_LANGUAGE_OF } from './template-language-of.constants';
import { TEMPLATE_TRANSLATIONS } from './template-translations.constants';

const randomizerTemplateTexts = (...codes: readonly string[]): readonly string[] => {
  const language = codes.map((code) => TEMPLATE_LANGUAGE_OF[code.toLowerCase()]).find((found) => found !== undefined);
  return language === undefined || language === 'en' ? RANDOMIZER_DIALOGUE_TEMPLATES : TEMPLATE_TRANSLATIONS[language];
};

export { randomizerTemplateTexts };
