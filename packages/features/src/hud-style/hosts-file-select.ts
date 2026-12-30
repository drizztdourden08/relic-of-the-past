/* @layer shared-features @kind logic */
import type { HudSettings } from '../settings/hud-settings.type';
import { hostDrawnHud } from './host-drawn-hud';

const hostsFileSelect = ({ fileSelectLook, hudMode, hudStyle }: Pick<HudSettings, 'fileSelectLook' | 'hudMode' | 'hudStyle'>): boolean => {
  if (fileSelectLook === 'match') return hudMode === 'enhanced' && hostDrawnHud(hudStyle);
  return fileSelectLook !== 'original' && fileSelectLook !== 'original-ja';
};

export { hostsFileSelect };
