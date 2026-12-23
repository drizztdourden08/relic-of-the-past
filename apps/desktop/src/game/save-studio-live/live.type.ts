/* @layer bridge-wasm @kind types */
import type { CheatCategory, SramSlot } from '@rotp/game-core';

type WriteCategory = Extract<CheatCategory, 'items' | 'stats'>;

type LiveState = 'no-game' | 'tools-off' | 'cheats-off' | 'values-off' | 'not-in-play' | 'ready';

interface LiveStatus {
  state: LiveState;
  profileId: string | null;
  slot: SramSlot | null;
}

interface LiveTarget {
  profileId: string;
  slot: SramSlot;
}

interface LiveWrite {
  offset: number;
  before: number;
  after: number;
}

export type { LiveState, LiveStatus, LiveTarget, LiveWrite, WriteCategory };
