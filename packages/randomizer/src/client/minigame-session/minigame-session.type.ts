/* @layer bridge-wasm @kind types */
interface MinigamePriceLines {
  ask: number;
  refuse: number;
}

/** The line indexes of each round's price, by game number and round. */
type PlanMinigameLines = ReadonlyMap<string, MinigamePriceLines>;

type MinigamePriceMessagesOf = (game: number, round: number) => { askMessageId: number; refuseMessageId: number };

export type { MinigamePriceLines, MinigamePriceMessagesOf, PlanMinigameLines };
