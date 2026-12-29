/* @layer renderer-app @kind types */
import type { SettingsOption } from '@drizztdourden08/tessera/composites';

interface AspectChoices {
  options: SettingsOption[];
  widePresets: SettingsOption[];
  tallPresets?: SettingsOption[];
}

interface RefreshAdvisory {
  hz: number;
  target: number;
}

export type { AspectChoices, RefreshAdvisory };
