/* @layer renderer-components @kind types */
import type { GameSettings } from '@rotp/features';
import type { SettingsChange } from './controls-settings.type';

interface DirectionsTabProps {
  settings: GameSettings;
  onChange: SettingsChange;
}

export type { DirectionsTabProps };
