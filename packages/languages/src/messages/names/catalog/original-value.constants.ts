/* @layer shared-game @kind constants */
import type { NameValue } from '../../variables/types';
import type { LanguageFamily } from '../grammar/grammar.type';
import { SPELLINGS_DE } from './original-spellings/de';
import { SPELLINGS_EN } from './original-spellings/en';
import { SPELLINGS_FR } from './original-spellings/fr';
import { SPELLINGS_JA } from './original-spellings/ja';

const SPELLINGS: Record<LanguageFamily, Record<string, NameValue>> = {
  en: SPELLINGS_EN,
  de: SPELLINGS_DE,
  fr: SPELLINGS_FR,
  ja: SPELLINGS_JA,
};

export { SPELLINGS };
