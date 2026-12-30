/* @layer shared-features @kind logic */
import type { HudSettings } from '../settings/hud-settings.type';
import { hostDrawnHud } from './host-drawn-hud';
import { DRAWN_FILE_SELECT_LOOKS } from './hosts-file-select.constants';

const hostsFileSelect = ({ fileSelectLook, hudMode, hudStyle }: Pick<HudSettings, 'fileSelectLook' | 'hudMode' | 'hudStyle'>): boolean => {
  if (fileSelectLook === 'match') return hudMode === 'enhanced' && hostDrawnHud(hudStyle);
  return DRAWN_FILE_SELECT_LOOKS.has(fileSelectLook);
};

export { hostsFileSelect };
