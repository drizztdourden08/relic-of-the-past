/* @layer bridge-wasm @kind logic */
import type { GameSettings, RaceSettingRules } from '@rotp/features';
import { hostDrawnHud, hudStylesOpen, lockedSettingsOf, tallHud } from '@rotp/features';
import { DEFAULT_SETTINGS } from './default-settings';
import { STARTS_ON_FIXES } from './starts-on-fixes.constants';

const keepKnownHud = (merged: GameSettings): void => {
  if (merged.hudMode !== 'enhanced') merged.hudMode = 'original';
  if (merged.hudStyle !== 'modern') merged.hudStyle = 'vanilla';
};

const forceOverlayForHostDrawnStyle = (merged: GameSettings): void => {
  if (!hostDrawnHud(merged.hudStyle)) return;
  merged.hudMode = 'enhanced';
  merged.hudEnhancedParts = ['main', 'pause'];
};

const mergeSettings = (partial: Partial<GameSettings>, race?: RaceSettingRules): GameSettings => {
  const merged = { ...DEFAULT_SETTINGS, ...partial, inRace: race !== undefined };
  merged.bugFixToggles = { ...STARTS_ON_FIXES, ...merged.bugFixToggles };

  if (!merged.developerToolsEnabled) merged.experimentalFeaturesEnabled = false;
  if (!merged.experimentalFeaturesEnabled) {
    merged.extraDungeon = false;
  }
  keepKnownHud(merged);
  if (!hudStylesOpen(merged)) {
    if (merged.hudStyle === 'modern') merged.hudStyle = 'vanilla';
    merged.hudStyleWaits = false;
  }

  Object.assign(merged, tallHud(merged));
  forceOverlayForHostDrawnStyle(merged);

  merged.enableAudio = true;

  return race === undefined ? merged : { ...merged, ...lockedSettingsOf(race) };
};

export { mergeSettings };
