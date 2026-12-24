/* @layer shared-game @kind logic */
import type { DialogueEntry } from '../../types';
import { breakAt } from './break-at';
import type { BreakSite } from './scan-break.type';

const breakSite = ({ id, tokens }: Pick<DialogueEntry, 'id' | 'tokens'>, tokenIndex: number): BreakSite | null => {
  const before = tokens[tokenIndex];
  const found = breakAt(tokens, tokenIndex + 1);
  if (before?.t !== 'text' || !found) return null;

  const afterIndex = tokenIndex + 1 + found.length;
  const after = tokens[afterIndex];
  if (after?.t !== 'text') return null;
  return { entryId: id, tokenIndex, before: before.v, breakId: found.breakId, after: after.v, afterIndex };
};

export { breakSite };
