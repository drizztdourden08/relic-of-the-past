/* @layer shared-storage @kind logic */
import type { VoteWinner } from './from-patch.type';

const winnerOf = (texts: Map<string, number> | undefined): VoteWinner | null => {
  const ranked = [...(texts ?? [])].sort((a, b) => b[1] - a[1]);
  const top = ranked[0];
  return top ? { text: top[0], seen: top[1], mixed: ranked.length > 1 } : null;
};

export { winnerOf };
