/* @layer bridge-wasm @kind logic */
import type { GameSettings } from '@rotp/features';
import { BUNDLE_FIXES, flyingTileDesignsOn, hostsFileSelect } from '@rotp/features';
import { offscreenEnemyMode } from '../settings';
import { rendersExtended } from '../ratio-capability';
import { LANG_GRAPHICS_KEYS } from '../live-settings-feature-words.constants';
import { walkSpeedMode } from '../walk-speed';
import { GAME_CHANGING_FIX_BUNDLE, RAW_FEATURE_KEYS, WIDESCREEN_FIX_BUNDLE } from './live-settings-gate.constants';

const gameplayFeatureIds = (s: GameSettings): string[] => {
  const ids: string[] = [];
  if (offscreenEnemyMode(s) === 'idle') ids.push('offscreenAI');
  if (offscreenEnemyMode(s) === 'paused') ids.push('pauseOffscreenAI');
  if (walkSpeedMode(s.walkSpeed) !== 0) ids.push('walkSpeed');
  if (flyingTileDesignsOn(s)) ids.push('flyingTilesMode');
  return ids;
};

const pictureFeatureIds = (s: GameSettings): string[] => {
  const ids: string[] = [];
  if (s.titleScreen === 'reimagined') ids.push('titleOverride');
  if (s.titleScreen === 'original' && s.originalTitle === 'ja') ids.push('jaTitleScreen');
  if (hostsFileSelect(s)) ids.push('hostFileSelect');
  if (s.fileSelectLook === 'original-ja') ids.push('jaFileSelectStyle');
  if (LANG_GRAPHICS_KEYS.some((key) => s[key] === true)) ids.push('languageScreens');
  if (s.widescreenPlayArea === true) ids.push('widescreenPlayArea');
  return ids;
};

const bugFixIds = (s: GameSettings): string[] => {
  const ids: string[] = [];
  for (const fix of BUNDLE_FIXES) {
    if (fix.bundleOrigin === WIDESCREEN_FIX_BUNDLE) {
      if (rendersExtended(s) && s.widescreenVisualFixes) ids.push(fix.id);
      continue;
    }
    const bundleMaster = fix.bundleOrigin === GAME_CHANGING_FIX_BUNDLE ? s.gameChangingBugFixes : s.miscBugFixes;
    if (s.bugFixToggles?.[fix.id] ?? bundleMaster) ids.push(fix.id);
  }
  return ids;
};

const requestedFeatureIds = (s: GameSettings): string[] => [
  ...RAW_FEATURE_KEYS.filter((key) => Boolean(s[key])),
  ...gameplayFeatureIds(s),
  ...pictureFeatureIds(s),
  ...bugFixIds(s),
];

export { requestedFeatureIds };
