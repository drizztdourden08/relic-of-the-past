/* @layer bridge-wasm @kind types */
import type { SettleLinks, WarnBlock } from '@rotp/game-core';

interface LinkedRule {
  id: string;
  settle?: SettleLinks;
  warn?: WarnBlock;
}

export type { LinkedRule };
