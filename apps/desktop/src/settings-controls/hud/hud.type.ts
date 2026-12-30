/* @layer renderer-app @kind types */
import type { FileSelectLook, GameSettings } from '@rotp/features';
import type { HudLayout } from '@rotp/hud';
import type { COLOR_KEYS } from './hud-controls.constants';

type ColorKey = typeof COLOR_KEYS[number];

interface FileSelectLookPictureProps extends Pick<GameSettings, 'hudMode' | 'hudStyle'> {
  look: FileSelectLook;
  layout: HudLayout;
}

export type { ColorKey, FileSelectLookPictureProps };
