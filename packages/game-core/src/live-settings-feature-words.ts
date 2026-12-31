/* @layer bridge-wasm @kind logic */
import { palaceInPlay } from './seed-palace';
import type { GameSettings } from '@rotp/features';
import { BUNDLE_FIXES, controlSchemeOf, hostDrawnHud } from '@rotp/features';
import { effectiveFeatureIds } from './live-settings-gate';
import { liveSettingsState } from './live-settings/live-settings-state';
import { rendersWide } from './ratio-capability';
import { offscreenEnemyMode } from './settings';
import { BUG_FIX_WORD_FEATURES2, FEATURES2_FLAGS, JA_GRAPHICS_KEYS, LANG_GRAPHICS_KEYS, PLAIN_FEATURE_KEYS } from './live-settings-feature-words.constants';

const modernControlsWanted = (s: GameSettings): boolean =>
  controlSchemeOf(s) === 'modern' && !s.vanillaSafe;

const hostMenuWanted = (s: GameSettings): boolean =>
  !s.vanillaSafe && hostDrawnHud(s.hudStyle) && liveSettingsState.hudPictures;

const bugFixWords = (effective: Set<string>): { features1: number; features2: number } => {
  let features1 = 0;
  let features2 = 0;
  for (const fix of BUNDLE_FIXES) {
    if (!effective.has(fix.id) || !fix.bit) continue;
    if (fix.word === BUG_FIX_WORD_FEATURES2) features2 |= fix.bit;
    else features1 |= fix.bit;
  }
  return { features1, features2 };
};

const wideViewBits = (s: GameSettings, effective: Set<string>): number => {
  const wideView = effective.has('extendedRendering') && rendersWide(s);
  if (!wideView) return 0;
  let bits = 0;
  if (effective.has('widescreenPlayArea')) bits |= FEATURES2_FLAGS.widescreenPlayArea;
  if (effective.has('offscreenAI') && offscreenEnemyMode(s) === 'idle') bits |= FEATURES2_FLAGS.widescreenIdleEnemies;
  return bits;
};

const switchBits = (effective: Set<string>): number =>
  [...PLAIN_FEATURE_KEYS, ...JA_GRAPHICS_KEYS, ...LANG_GRAPHICS_KEYS].reduce((bits, key) => (effective.has(key) ? bits | FEATURES2_FLAGS[key] : bits), 0);

const buildFeatureWords = (s: GameSettings): { features1: number; features2: number } => {
  const effective = effectiveFeatureIds(s);
  const { features1, features2: fixBits } = bugFixWords(effective);
  let f2 = fixBits | wideViewBits(s, effective);
  if (modernControlsWanted(s)) f2 |= FEATURES2_FLAGS.modernControls;
  if (hostMenuWanted(s)) f2 |= FEATURES2_FLAGS.hostMenu;
  if ((s.allowDiving && !s.vanillaSafe) || palaceInPlay(s)) f2 |= FEATURES2_FLAGS.allowDiving;
  return { features1, features2: f2 | switchBits(effective) };
};

export { buildFeatureWords };
