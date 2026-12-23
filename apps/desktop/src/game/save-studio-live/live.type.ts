/* @layer bridge-wasm @kind types */
import type { SramSlot } from '@rotp/game-core';

/**
 * Whether the running game takes a change to its file in play: no game runs, developer tools or
 * cheats are off for it, no file is being played, or it is ready.
 */
type LiveState = 'no-game' | 'tools-off' | 'cheats-off' | 'not-in-play' | 'ready';

interface LiveStatus {
  state: LiveState;
  profileId: string | null;
  slot: SramSlot | null;
}

/** A byte of the file in play to set, by its offset in the file's block. */
interface LiveWrite {
  offset: number;
  after: number;
}

export type { LiveState, LiveStatus, LiveWrite };
