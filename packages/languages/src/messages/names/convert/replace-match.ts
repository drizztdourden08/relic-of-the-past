/* @layer shared-game @kind logic */
import type { Token } from '../../types';
import { BASE_FORM } from '../grammar/grammar.constants';
import type { NameMatch } from './convert.type';
import { splitsOf } from './scan-break';

const refOf = (match: NameMatch): Token => ({
  t: 'ref',
  key: match.key,
  ...(match.form === BASE_FORM ? {} : { form: match.form }),
  ...(match.casing ? { casing: match.casing } : {}),
});

const textTokens = (...parts: string[]): Token[] =>
  parts.filter((part) => part.length > 0).map((part): Token => ({ t: 'text', v: part }));

const replaceInText = (tokens: Token[], match: NameMatch): boolean => {
  const token = tokens[match.tokenIndex];
  const end = match.at + match.text.length;
  if (token?.t !== 'text' || token.v.slice(match.at, end) !== match.text) return false;
  const around = [...textTokens(token.v.slice(0, match.at)), refOf(match), ...textTokens(token.v.slice(end))];
  tokens.splice(match.tokenIndex, 1, ...around);
  return true;
};

const replaceAcrossBreak = (tokens: Token[], match: NameMatch): boolean => {
  const before = tokens[match.tokenIndex];
  const after = tokens[match.tokenIndex + 2];
  if (before?.t !== 'text' || after?.t !== 'text' || tokens[match.tokenIndex + 1]?.t !== 'break') return false;

  const head = before.v.slice(match.at).trimEnd();
  const split = splitsOf(match.text).find((part) => part.head === head && after.v.startsWith(part.tail));
  if (!split) return false;
  tokens.splice(
    match.tokenIndex, 3,
    ...textTokens(before.v.slice(0, match.at)), refOf(match), ...textTokens(after.v.slice(split.tail.length)),
  );
  return true;
};

const replaceMatch = (tokens: Token[], match: NameMatch): boolean => (
  match.reason === 'split-by-break' ? replaceAcrossBreak(tokens, match) : replaceInText(tokens, match)
);

export { replaceMatch };
