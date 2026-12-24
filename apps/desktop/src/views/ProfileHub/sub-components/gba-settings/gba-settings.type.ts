/* @layer renderer-components @kind types */
import type { GameSettings, GbaDifference } from '@rotp/features';

interface GbaAvailability {
  hasSupplement: boolean;
  supplementFile: string | null;
}

interface GbaSettingsProps {
  settings: GameSettings;
  onChange: (patch: Partial<GameSettings>) => void;
}

interface GbaDifferenceRow extends GbaDifference {
  label: string;
  detail: string;
}

export type { GbaAvailability, GbaDifferenceRow, GbaSettingsProps };
