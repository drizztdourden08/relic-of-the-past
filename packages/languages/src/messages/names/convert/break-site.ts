/* @layer shared-game @kind logic */
import type { DialogueEntry } from '../../types';
import type { BreakSite } from './scan-break.type';

const breakSite = ({ id, tokens }: DialogueEntry, breakIndex: number): BreakSite | null => {
  const [before, token, after] = tokens.slice(breakIndex - 1, breakIndex + 2);
  if (before?.t !== 'text' || token?.t !== 'break' || after?.t !== 'text') return null;
  return { entryId: id, tokenIndex: breakIndex - 1, before: before.v, after: after.v, token };
};

export { breakSite };
