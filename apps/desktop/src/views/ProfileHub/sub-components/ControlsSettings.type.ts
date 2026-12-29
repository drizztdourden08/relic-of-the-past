/* @layer renderer-components @kind types */
import type { GameSettings } from '@rotp/features';

interface ControlsSettingsProps {
  settings: GameSettings;
  onChange: (patch: Partial<GameSettings>) => void;
  profileId: string;
  initialTab?: string;
}

export type { ControlsSettingsProps };
