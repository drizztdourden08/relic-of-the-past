/* @layer bridge-wasm @kind types */
interface MinigameItemKey {
  /** The number of the game in the core. */
  game: number;
  /** The item among the game's own, counted from 0. */
  item: number;
}

export type { MinigameItemKey };
