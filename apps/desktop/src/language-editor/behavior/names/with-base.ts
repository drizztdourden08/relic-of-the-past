/* @layer renderer-components @kind logic */
import { MENU_FORM, isFoundSpelling } from '@rotp/languages';
import type { NameValue } from '@rotp/languages';

const formsWithBase = (value: NameValue, base: string, baseline: NameValue): Record<string, string> => {
  const originals: Record<string, string> = baseline.forms ?? {};
  const follows = (form: string, text: string): boolean => (
    isFoundSpelling(form) || (form === MENU_FORM && text === originals[form])
  );
  const kept = Object.entries(value.forms ?? {}).filter(([form, text]) => !follows(form, text));
  const own: Record<string, string> = Object.fromEntries(kept);
  if (base !== baseline.base) return own;

  const back = Object.entries(originals).filter(([form, text]) => form in own || follows(form, text));
  return { ...Object.fromEntries(back), ...own };
};

const withBase = (value: NameValue, base: string, baseline: NameValue | null): NameValue => {
  if (baseline === null) return { ...value, base };
  const named: NameValue = value.grammar ? { base, grammar: value.grammar } : { base };
  const forms = formsWithBase(value, base, baseline);
  return Object.keys(forms).length === 0 ? named : { ...named, forms };
};

export { withBase };
