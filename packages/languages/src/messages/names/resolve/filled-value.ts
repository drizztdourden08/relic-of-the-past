/* @layer shared-game @kind logic */
import type { NameTexts } from './name-texts.type';

const isBlank = (text: string): boolean => text.trim() === '';

const filledValue = <T extends NameTexts>(value: T): T | null => {
  const { base, forms = {} }: NameTexts = value;
  const stored = Object.entries(forms);
  const filled = stored.filter(([, text]) => !isBlank(text));
  const isSet = base === undefined ? filled.length > 0 : !isBlank(base);
  if (!isSet) return null;
  return filled.length === stored.length ? value : { ...value, forms: Object.fromEntries(filled) };
};

export { filledValue };
