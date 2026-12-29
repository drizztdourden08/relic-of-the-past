/* @layer shared-game @kind types */
import type { DiggingGameRules } from '../digging-game';

interface SeedTwists {
  fluteDigSpot?: number;
  diggingGame?: DiggingGameRules;
  fourSwordPalace?: boolean;
  hideMedallionSigns?: boolean;
}

export type { SeedTwists };
