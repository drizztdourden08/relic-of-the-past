/* @layer bridge-wasm @kind logic */
import type { GameSettings, RaceSettingRules } from '@rotp/features';
import { hostDrawnHud, lockedSettingsOf, tallHud } from '@rotp/features';
import { DEFAULT_SETTINGS } from './default-settings';

const forceOverlayForHostDrawnStyle = (merged: GameSettings): void => {
  if (!hostDrawnHud(merged.hudStyle)) return;
  merged.hudMode = 'enhanced';
  merged.hudEnhancedParts = ['main', 'pause'];
};

const mergeSettings = (partial: Partial<GameSettings>, race?: RaceSettingRules): GameSettings => {
  const merged = { ...DEFAULT_SETTINGS, ...partial };

  if (!merged.developerToolsEnabled) merged.experimentalFeaturesEnabled = false;
  if (!merged.experimentalFeaturesEnabled) {
    if (merged.hudStyle === 'modern') merged.hudStyle = 'vanilla';
    merged.hudStyleWaits = false;
    merged.extraDungeon = false;
  }

  Object.assign(merged, tallHud(merged));
  forceOverlayForHostDrawnStyle(merged);

  merged.enableAudio = true;

  return race === undefined ? merged : { ...merged, ...lockedSettingsOf(race) };
};

export { mergeSettings };
