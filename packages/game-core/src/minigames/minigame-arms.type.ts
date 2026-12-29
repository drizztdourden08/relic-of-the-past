/* @layer bridge-wasm @kind types */
interface MinigameListArm {
  game: number;
  /** One byte for each result. */
  results: readonly number[];
  /** How many of the last ones repeat after the end. */
  tail: number;
  chests: number;
  seconds: number;
}

interface MinigameItemArm {
  game: number;
  item: number;
  newItem: number;
  messageId: number;
  fireId: number;
}

interface MinigamePriceArm {
  kind: number;
  nativeId: number;
  amount: number;
  askMessageId: number;
  refuseMessageId: number;
}

interface MinigamePricesArm {
  game: number;
  prices: readonly MinigamePriceArm[];
  tail: number;
}

interface ArcheryArm {
  shots: number;
  good: number;
  bad: number;
  speed: number;
  pays: readonly number[];
  goals: readonly { hits: number; inARow: number }[];
}

interface MinigameArms {
  lists: readonly MinigameListArm[];
  items: readonly MinigameItemArm[];
  prices: readonly MinigamePricesArm[];
  archery?: ArcheryArm;
}

export type { ArcheryArm, MinigameArms, MinigameItemArm, MinigameListArm, MinigamePriceArm, MinigamePricesArm };
