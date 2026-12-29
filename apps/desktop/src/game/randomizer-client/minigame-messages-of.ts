/* @layer bridge-wasm @kind logic */
import { minigamePriceKey } from '@rotp/randomizer';
import type { MinigamePriceMessagesOf, PlanMinigameLines } from '@rotp/randomizer';

const minigameMessagesOf = (lines: PlanMinigameLines, messageIdOf: (index: number) => number): MinigamePriceMessagesOf => (game, round) => {
  const at = lines.get(minigamePriceKey(game, round));
  return { askMessageId: messageIdOf(at?.ask ?? -1), refuseMessageId: messageIdOf(at?.refuse ?? -1) };
};

export { minigameMessagesOf };
