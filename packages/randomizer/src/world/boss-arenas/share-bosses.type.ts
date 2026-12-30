/* @layer shared-game @kind types */
import type { BossArena, BossId } from './boss-arenas.type';

interface BossShare {
  arenas: readonly BossArena[];
  joins: readonly BossId[];
  once: boolean;
}

export type { BossShare };
