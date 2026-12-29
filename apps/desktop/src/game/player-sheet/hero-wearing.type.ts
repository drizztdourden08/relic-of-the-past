/* @layer renderer-lib @kind types */
import type { PlayerSheet, Wearing } from '@rotp/game-data';
import type { ResolvedRow } from '@rotp/packs';

interface HeroWearing {
  sheet: PlayerSheet | null;
  row: ResolvedRow | null;
  wearing: Wearing;
}

export type { HeroWearing };
