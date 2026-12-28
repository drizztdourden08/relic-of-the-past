/* @layer shared-game @kind logic */
import type { NameGrammar, NameValue, PackNameValue } from '../../variables/types';
import { MENU_FORM } from '../grammar/grammar.constants';
import { isMenuOnly } from './is-menu-only';
import { VOWEL_START } from './pack-value-over.constants';

const grammarOver = (base: string, below: NameValue): NameGrammar => {
  const { gender, number } = below.grammar ?? {};
  return {
    ...(gender === undefined ? {} : { gender }),
    ...(number === undefined ? {} : { number }),
    ...(VOWEL_START.test(base.normalize('NFD')) ? { elides: true } : {}),
  };
};

const packValueOver = (value: PackNameValue, below: NameValue | undefined): NameValue | null => {
  if (isMenuOnly(value)) return below ? { ...below, forms: { ...below.forms, [MENU_FORM]: value.forms.menu } } : null;
  return value.grammar === undefined && below ? { ...value, grammar: grammarOver(value.base, below) } : value;
};

export { packValueOver };
