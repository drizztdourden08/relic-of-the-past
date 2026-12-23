/* @layer shared-game @kind logic */
import type { Token } from '../../types';
import type { NameMatch, SearchPhrase } from './convert.type';
import { endsWord, startsWord } from './word-edges';

const SPACE = ' ';

const textAt = (tokens: Token[], at: number): string | null => {
  const token = tokens[at];
  return token?.t === 'text' ? token.v : null;
};

const splitsOf = (phrase: string): { head: string; tail: string }[] => {
  const splits: { head: string; tail: string }[] = [];
  for (let at = phrase.indexOf(SPACE); at !== -1; at = phrase.indexOf(SPACE, at + 1)) {
    splits.push({ head: phrase.slice(0, at), tail: phrase.slice(at + 1) });
  }
  return splits;
};

const breakHead = (before: string, after: string, phrase: SearchPhrase): string | null => {
  const line = before.trimEnd();
  for (const { head, tail } of splitsOf(phrase.text)) {
    const at = line.length - head.length;
    if (at < 0 || !line.endsWith(head) || !after.startsWith(tail)) continue;
    if (startsWord(line, at) && endsWord(after, tail.length)) return head;
  }
  return null;
};

const scanBreak = (entryId: number, tokens: Token[], breakIndex: number, phrases: SearchPhrase[]): NameMatch | null => {
  const before = textAt(tokens, breakIndex - 1);
  const after = textAt(tokens, breakIndex + 1);
  if (tokens[breakIndex]?.t !== 'break' || before === null || after === null) return null;

  for (const phrase of phrases) {
    const head = breakHead(before, after, phrase);
    if (head === null) continue;
    const at = before.trimEnd().length - head.length;
    return {
      id: `${entryId}:${breakIndex - 1}:${at}:${phrase.key}`,
      entryId,
      tokenIndex: breakIndex - 1,
      at,
      text: phrase.text,
      key: phrase.key,
      form: phrase.form,
      confidence: 'check',
      reason: 'split-by-break',
    };
  }
  return null;
};

export { scanBreak, splitsOf };
