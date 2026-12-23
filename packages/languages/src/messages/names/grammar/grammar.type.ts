/* @layer shared-game @kind types */
import type { FormId, NameGrammar, NameValue } from '../../variables/types';

type LanguageFamily = 'en' | 'de' | 'fr' | 'ja';

type FormSpec = { id: FormId; label: string; derived: boolean };

type GrammarRules = {
  language: LanguageFamily | 'default';
  forms: FormSpec[];
  facts: (keyof NameGrammar)[];
  derive: (value: NameValue, form: FormId) => string | null;
};

export type { FormSpec, GrammarRules, LanguageFamily };
