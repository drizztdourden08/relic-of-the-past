/* @layer shared-game @kind logic */
import type { NameValue } from '../../../variables/types';
import { isTextSpelling } from './is-text-spelling';

const withoutTextSpellings = (value: NameValue): NameValue => {
  const { forms, ...rest } = value;
  const kept = Object.entries(forms ?? {}).filter(([form]) => !isTextSpelling(form));
  return kept.length === 0 ? rest : { ...rest, forms: Object.fromEntries(kept) };
};

export { withoutTextSpellings };
