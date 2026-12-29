/* @layer shared-asset-extraction @kind logic */
import { RANDOMIZER_DIALOGUE_TEMPLATES } from './randomizer-templates.constants';
import type { TemplateLanguage } from './randomizer-templates.type';
import { TEMPLATE_TRANSLATIONS } from './template-translations.constants';

const receiptTemplateTexts = (language: TemplateLanguage | 'en'): readonly string[] =>
  (language === 'en' ? RANDOMIZER_DIALOGUE_TEMPLATES : TEMPLATE_TRANSLATIONS[language]);

export { receiptTemplateTexts };
