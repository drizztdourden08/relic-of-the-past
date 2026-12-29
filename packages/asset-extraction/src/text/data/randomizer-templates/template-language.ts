/* @layer shared-asset-extraction @kind logic */
import type { TemplateLanguage } from './randomizer-templates.type';
import { TEMPLATE_LANGUAGE_OF } from './template-language-of.constants';

const templateLanguage = (...codes: readonly string[]): TemplateLanguage | 'en' =>
  codes.map((code) => TEMPLATE_LANGUAGE_OF[code.toLowerCase()]).find((found) => found !== undefined) ?? 'en';

export { templateLanguage };
