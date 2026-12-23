/* @layer renderer-components @kind logic */
import type { NameGrammar, NameValue } from '@rotp/languages';

const withBase = (value: NameValue, base: string): NameValue => ({ ...value, base });

const withGrammar = (value: NameValue, grammar: NameGrammar): NameValue => {
  const { grammar: _dropped, ...rest } = value;
  return Object.keys(grammar).length === 0 ? rest : { ...rest, grammar };
};

/* An empty text removes the override, so the form is derived again. */
const withForm = (value: NameValue, form: string, text: string): NameValue => {
  const forms = { ...value.forms };
  if (text.length === 0) delete forms[form];
  else forms[form] = text;
  const { forms: _dropped, ...rest } = value;
  return Object.keys(forms).length === 0 ? rest : { ...rest, forms };
};

const withoutForm = (value: NameValue, form: string): NameValue => withForm(value, form, '');

export { withBase, withForm, withGrammar, withoutForm };
