/* @layer bridge-wasm @kind logic */
import type { GameSettings, RaceSettingRules } from '@rotp/features';
import { hostDrawnHud, lockedSettingsOf, picturePresetOf, tallHud } from '@rotp/features';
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

const keepOriginalPicture = (merged: GameSettings, { enemyBurn }: Partial<GameSettings>): void => {
  if (enemyBurn === undefined && picturePresetOf({ ...merged, enemyBurn: false }) === 'original') merged.enemyBurn = false;
};

const mergeSettings = (partial: Partial<GameSettings>, race?: RaceSettingRules): GameSettings => {
  const merged = { ...DEFAULT_SETTINGS, ...partial, inRace: race !== undefined };
  merged.bugFixToggles = { ...STARTS_ON_FIXES, ...merged.bugFixToggles };

  if (!merged.developerToolsEnabled) merged.experimentalFeaturesEnabled = false;
  keepKnownHud(merged);
  keepOriginalPicture(merged, partial);

  Object.assign(merged, tallHud(merged));
  forceOverlayForHostDrawnStyle(merged);

  merged.enableAudio = true;

  return race === undefined ? merged : { ...merged, ...lockedSettingsOf(race) };
};

export { mergeSettings };
