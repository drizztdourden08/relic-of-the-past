/* @layer shared-storage @kind logic */
import { isOtherSpelling } from '../../messages/names';

const startsUpper = (text: string): boolean => {
  const first = text.charAt(0);
  return first !== first.toLowerCase();
};

const baseFromSpelling = (forms: Record<string, string>, base: string): string => {
  const text = Object.entries(forms).find(([form]) => isOtherSpelling(form))?.[1];
  if (text === undefined) return base;
  return startsUpper(base) ? `${text.charAt(0).toUpperCase()}${text.slice(1)}` : text;
};

export { baseFromSpelling };
