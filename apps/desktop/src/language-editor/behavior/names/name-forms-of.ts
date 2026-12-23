/* @layer renderer-components @kind logic */
import { BASE_FORM, MENU_FORM, valueText } from '@rotp/languages';
import type { FormSpec, GrammarRules, NameValue } from '@rotp/languages';
import type { NameFormRow } from '@rotp/design/packs';
import { NO_FORMS } from './name-editor.constants';
import { withoutForm } from './without-form';

const nameFormsOf = (value: NameValue | null, rules: GrammarRules, labelOf: (spec: FormSpec) => string): NameFormRow[] => {
  if (!value) return NO_FORMS;
  return rules.forms
    .filter((spec) => spec.id !== BASE_FORM && spec.id !== MENU_FORM)
    .map((spec) => ({
      id: spec.id,
      label: labelOf(spec),
      derived: valueText(withoutForm(value, spec.id), { form: spec.id }, rules),
      override: value.forms?.[spec.id] ?? null,
    }));
};

export { nameFormsOf };
