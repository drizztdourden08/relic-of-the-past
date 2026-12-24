/* @layer shared-game @kind logic */
import { advanceOfToken, isWaitToken } from '../../lines/advance-codes';
import type { Token } from '../../types';
import type { BreakAt } from './scan-break.type';

const isScroll = (token: Token | undefined): boolean => (
  token !== undefined && advanceOfToken(token)?.kind === 'scroll'
);

const breakAt = (tokens: Token[], at: number): BreakAt | null => {
  const token = tokens[at];
  if (token?.t === 'break') return { breakId: `${token.row}`, length: 1 };
  if (isScroll(token)) return { breakId: 's', length: 1 };
  return token && isWaitToken(token) && isScroll(tokens[at + 1]) ? { breakId: 'w', length: 2 } : null;
};

export { breakAt };
