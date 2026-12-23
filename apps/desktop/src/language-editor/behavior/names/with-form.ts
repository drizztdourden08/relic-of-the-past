/* @layer renderer-components @kind logic */
import type { NameValue } from '@rotp/languages';

const withForm = (value: NameValue, form: string, text: string): NameValue => {
  const forms = { ...value.forms };
  if (text.length === 0) delete forms[form];
  else forms[form] = text;
  const { forms: _dropped, ...rest } = value;
  return Object.keys(forms).length === 0 ? rest : { ...rest, forms };
};

export { withForm };
