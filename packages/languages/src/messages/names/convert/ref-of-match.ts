/* @layer shared-game @kind logic */
import type { RefCasing, Token } from '../../types';
import type { FormId, SetNameVariable } from '../../variables/types';
import { BASE_FORM } from '../grammar/grammar.constants';
import type { GrammarRules } from '../grammar/grammar.type';
import { applyCasing } from '../resolve/apply-casing';
import { valueText } from '../resolve/value-text';
import type { NameMatch } from './convert.type';
import { foundForm } from './found-form';

const refToken = (key: string, form: FormId, casing: RefCasing | undefined): Token => ({
  t: 'ref',
  key,
  ...(form === BASE_FORM ? {} : { form }),
  ...(casing ? { casing } : {}),
});

const refOfMatch = (row: SetNameVariable, match: NameMatch, rules: GrammarRules): Token => {
  const { key, form, casing, broken, text } = match;
  const printed = broken ? null : valueText(row.authored ?? row.value, match, rules);
  if (printed === text) return refToken(key, form, casing);
  return refToken(key, foundForm(row, match), applyCasing(text, casing) === text ? casing : undefined);
};

export { refOfMatch };
