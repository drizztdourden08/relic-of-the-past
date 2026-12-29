/* @layer shared-game @kind types */
import type { MinigameSettings } from '../minigames/settings';

interface SeedTwists {
  fluteDigSpot?: number;
  fourSwordPalace?: boolean;
  minigames?: MinigameSettings;
  hideMedallionSigns?: boolean;
}

export type { SeedTwists };
