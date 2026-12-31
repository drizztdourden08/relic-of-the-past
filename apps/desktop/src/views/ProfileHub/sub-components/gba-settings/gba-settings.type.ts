/* @layer renderer-components @kind types */
import type { GameSettings, GbaEntry } from '@rotp/features';

interface GbaSettingsProps {
  settings: GameSettings;
  onChange: (patch: Partial<GameSettings>) => void;
}

interface GbaPresetRowProps extends GbaSettingsProps {
  entries: readonly GbaEntry[];
}

export type { GbaPresetRowProps, GbaSettingsProps };
