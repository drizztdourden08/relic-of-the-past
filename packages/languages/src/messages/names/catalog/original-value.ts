/* @layer shared-game @kind logic */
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

const originalValue = (key: string, family: LanguageFamily | null): NameValue | null => {
  if (family === null) return null;
  return SPELLINGS[family][key] ?? null;
};

export { originalValue };
