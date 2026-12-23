/* @layer shared-game @kind logic */
import type { NameValue } from '../../variables/types';
import type { LanguageFamily } from '../grammar/grammar.type';
import { SPELLINGS } from './original-value.constants';

const originalValue = (key: string, family: LanguageFamily | null): NameValue | null => {
  if (family === null) return null;
  return SPELLINGS[family][key] ?? null;
};

export { originalValue };
