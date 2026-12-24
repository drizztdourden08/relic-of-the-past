/* @layer shared-game @kind logic */
import { printRef } from '../../../tokens/print-ref';
import type { RefToken } from '../../../tokens/parse-ref.type';
import type { DialogueEntry, Token } from '../../../types';
import { refTokens } from '../../resolve/ref-tokens';
import { valueText } from '../../resolve/value-text';
import { mergeText } from '../merge-text';
import { addedRefs } from './added-refs';
import { refsOf } from './refs-of';
import { sameJson } from './same-json';
import type { UndoContext } from './undo-entry.type';

const originalOf = (token: RefToken, { rows, rules }: UndoContext): Token[] => {
  const row = rows.get(token.key);
  return row ? refTokens(token, valueText(row.authored ?? row.value, token, rules)) : [token];
};

const undoEntry = (entry: DialogueEntry, before: Token[], after: Token[], context: UndoContext): DialogueEntry => {
  if (sameJson(before, after)) return entry;
  const keepsNone = refsOf(after).every((token) => !context.keep.has(token.key));
  if (keepsNone && sameJson(entry.tokens, after)) return { ...entry, tokens: before };

  const added = addedRefs(before, after);
  const tokens = entry.tokens.flatMap((token): Token[] => {
    if (token.t !== 'ref' || context.keep.has(token.key)) return [token];
    const left = added.get(printRef(token)) ?? 0;
    if (left <= 0) return [token];
    added.set(printRef(token), left - 1);
    return originalOf(token, context);
  });
  return { ...entry, tokens: mergeText(tokens) };
};

export { undoEntry };
