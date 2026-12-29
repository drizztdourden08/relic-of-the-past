/* @layer renderer-components @kind types */
import type { GameSettings, PathLook } from '@rotp/features';
import type { SettingsPatch } from '../settings-controls.type';

interface PathLookControlProps {
  settings: GameSettings;
  onChange: SettingsPatch;
  disabled: boolean;
}

interface PathPreviewProps {
  look: PathLook;
  settings: GameSettings;
  isActive: boolean;
}

export type { PathLookControlProps, PathPreviewProps };
