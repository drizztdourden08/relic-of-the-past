/* @layer shared-asset-extraction @kind constants */
import type { TemplateLanguage } from './randomizer-templates.type';

const TEMPLATE_LANGUAGE_OF: Readonly<Partial<Record<string, TemplateLanguage | 'en'>>> = {
  us: 'en',
  en: 'en',
  'en-redux': 'en',
  de: 'de',
  es: 'es',
  fr: 'fr',
  'fr-c': 'fr',
  'fr-ca': 'fr',
  it: 'it',
  nl: 'nl',
  pl: 'pl',
  pt: 'pt',
  'pt-br': 'pt',
  sv: 'sv',
};

export { TEMPLATE_LANGUAGE_OF };
