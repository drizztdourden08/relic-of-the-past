/* @layer renderer-components @kind logic */
import { originalValue } from '@rotp/languages';
import type { PackLanguage } from '@rotp/languages';
import type { PackCell } from '../pack-cells.type';

const isOriginalText = ({ key, language, form, text }: PackCell, languages: readonly PackLanguage[]): boolean => {
  const original = originalValue(key, languages.find((one) => one.key === language)?.family ?? null);
  return text === (form === undefined ? original?.base : original?.forms?.[form]);
};

export { isOriginalText };
