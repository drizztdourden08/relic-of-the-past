/* @layer bridge-wasm @kind types */
import type { LocationKey } from '../../world/location-key';

interface MinigamePriceLines {
  ask: number;
  refuse: number;
}

type PlanMinigameLines = ReadonlyMap<string, MinigamePriceLines>;

type MinigamePriceMessagesOf = (game: number, round: number) => { askMessageId: number; refuseMessageId: number };

interface MinigameItemContext {
  messageIdOf: (location: LocationKey) => number;
  fireIdOf: (location: LocationKey) => number;
}

interface MinigamePriceContext {
  priceMessagesOf: MinigamePriceMessagesOf;
  receiveIdOf: (item: string) => number | undefined;
}

export type { MinigameItemContext, MinigamePriceContext, MinigamePriceLines, MinigamePriceMessagesOf, PlanMinigameLines };
