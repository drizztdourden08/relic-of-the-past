/* @layer renderer-components @kind types */
import type { NameGrammar } from '@rotp/languages';
import type { NameFitTone } from '../names.type';

type NameFieldHint = { tone: NameFitTone; text: string };

type NameValuesGridWords = {
  name: string;
  gender: string;
  number: string;
  elides: string;
  menu: string;
  unset: string;
  genders: Record<'m' | 'f' | 'n', string>;
  numbers: Record<'sg' | 'pl', string>;
};

type NameValuesGridProps = {
  base: string;
  grammar: NameGrammar;
  facts: readonly (keyof NameGrammar)[];
  menu: string | null;
  baseHint: NameFieldHint | null;
  menuHint: NameFieldHint | null;
  readOnly: boolean;
  words: NameValuesGridWords;
  onBaseChange: (text: string) => void;
  onGrammarChange: (grammar: NameGrammar) => void;
  onMenuChange: (text: string) => void;
};

type NameGrammarFieldsProps = Pick<
  NameValuesGridProps, 'grammar' | 'facts' | 'readOnly' | 'words' | 'onGrammarChange'
>;

export type { NameFieldHint, NameGrammarFieldsProps, NameValuesGridProps, NameValuesGridWords };
