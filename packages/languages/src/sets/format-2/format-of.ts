/* @layer shared-storage @kind logic */
import { isLateLetter } from '@rotp/game-data';
import type { LanguageSet, Token } from '../../messages';
import { BASE_SET_FORMAT, SET_FORMAT } from './format-2.constants';
import { variablesOf } from './variables-of';

const hasLateLetter = (text: string): boolean => [...text.normalize('NFC')].some(isLateLetter);

const isLateToken = (token: Token, terms: ReadonlySet<string>): boolean => {
  if (token.t === 'text') return hasLateLetter(token.v);
  return token.t === 'ref' && (token.form !== undefined || token.casing !== undefined || !terms.has(token.key));
};

const overridesOf = (set: LanguageSet): string[] => Object.values(set.text ?? {}).flatMap((group) => Object.values(group));

const formatOf = (set: LanguageSet): number => {
  if (set.nameVariables !== undefined && set.nameVariables.length > 0) return SET_FORMAT;
  const variables = variablesOf(set);
  const terms = new Set(variables.map((row) => row.key));
  const isLate = set.dialogue.some((entry) => entry.tokens.some((token) => isLateToken(token, terms)))
    || variables.some((row) => hasLateLetter(row.value ?? ''))
    || overridesOf(set).some(hasLateLetter);
  return isLate ? SET_FORMAT : BASE_SET_FORMAT;
};

export { formatOf };
