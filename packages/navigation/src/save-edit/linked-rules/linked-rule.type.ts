/* @layer bridge-wasm @kind types */
import type { SettleLinks, WarnBlock } from '@rotp/game-core';

/** One rule of the game's own bookkeeping: the writes that go with an edit, and the states it marks as odd. */
interface LinkedRule {
  id: string;
  settle?: SettleLinks;
  warn?: WarnBlock;
}

export type { LinkedRule };
