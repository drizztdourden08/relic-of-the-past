/* @layer renderer-components @kind logic */
import type { DialogueEntry, NameMatch } from '@rotp/languages';
import { CONTEXT_GLYPHS } from './names.constants';
import type { MatchContext } from './conversion-rows.type';

const textAt = (entry: DialogueEntry | undefined, index: number): string => {
  const token = entry?.tokens[index];
  return token?.t === 'text' ? token.v : '';
};

const matchContext = (entry: DialogueEntry | undefined, match: NameMatch): MatchContext => {
  const { tokenIndex, at, text, broken } = match;
  const line = textAt(entry, tokenIndex);
  const before = line.slice(Math.max(0, at - CONTEXT_GLYPHS), at);
  if (!broken) {
    const end = at + text.length;
    return { before, found: text, after: line.slice(end, end + CONTEXT_GLYPHS) };
  }
  const [head = '', tail = ''] = broken.text.split(`[${broken.row}]`);
  const next = textAt(entry, tokenIndex + 2);
  return { before, found: `${head.trimEnd()} / ${tail}`, after: next.slice(tail.length, tail.length + CONTEXT_GLYPHS) };
};

export { matchContext };
