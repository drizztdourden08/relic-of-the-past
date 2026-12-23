/* @layer bridge-wasm @kind types */
import type { SramSlot } from '@rotp/game-core';

type LiveState = 'no-game' | 'tools-off' | 'cheats-off' | 'not-in-play' | 'ready';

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
  after: number;
}

export type { LiveState, LiveStatus, LiveTarget, LiveWrite };
