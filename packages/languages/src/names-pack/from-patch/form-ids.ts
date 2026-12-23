/* @layer shared-storage @kind logic */
import type { NameValue } from '../../messages';
import { BASE_FORM } from '../../messages/names';
import type { GrammarRules } from '../../messages/names';

const formIds = (current: NameValue, rules: GrammarRules): Set<string> =>
  new Set([BASE_FORM, ...Object.keys(current.forms ?? {}), ...rules.forms.map((spec) => spec.id)]);

export { formIds };
