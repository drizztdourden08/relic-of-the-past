/* @layer bridge-wasm @kind logic */
import type { GameSettings } from '@rotp/features';
import { BUNDLE_FIXES, controlSchemeOf, extraDungeonOn, hostDrawnHud } from '@rotp/features';
import { effectiveFeatureIds } from './live-settings-gate';
import { rendersWide } from './ratio-capability';
import { offscreenEnemyMode } from './settings';
import { BUG_FIX_WORD_FEATURES2, FEATURES2_FLAGS, JA_GRAPHICS_KEYS, LANG_GRAPHICS_KEYS } from './live-settings-feature-words.constants';

const modernControlsWanted = (s: GameSettings): boolean =>
  controlSchemeOf(s) === 'modern' && !s.vanillaSafe;

const hostMenuWanted = (s: GameSettings): boolean =>
  !s.vanillaSafe && hostDrawnHud(s.hudStyle);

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

const graphicsBits = (effective: Set<string>): number =>
  [...JA_GRAPHICS_KEYS, ...LANG_GRAPHICS_KEYS].reduce((bits, key) => (effective.has(key) ? bits | FEATURES2_FLAGS[key] : bits), 0);

const buildFeatureWords = (s: GameSettings): { features1: number; features2: number } => {
  const effective = effectiveFeatureIds(s);
  const { features1, features2: fixBits } = bugFixWords(effective);
  let f2 = fixBits | wideViewBits(s, effective);
  if (effective.has('titleOverride')) f2 |= FEATURES2_FLAGS.titleOverride;
  if (modernControlsWanted(s)) f2 |= FEATURES2_FLAGS.modernControls;
  if (hostMenuWanted(s)) f2 |= FEATURES2_FLAGS.hostMenu;
  if ((s.allowDiving && !s.vanillaSafe) || extraDungeonOn(s)) f2 |= FEATURES2_FLAGS.allowDiving;
  if (effective.has('flyingTiles')) f2 |= FEATURES2_FLAGS.flyingTiles;
  if (effective.has('extendedLetters')) f2 |= FEATURES2_FLAGS.extendedLetters;
  if (effective.has('mapMemory')) f2 |= FEATURES2_FLAGS.mapMemory;
  if (effective.has('languageScreens')) f2 |= FEATURES2_FLAGS.languageScreens;
  return { features1, features2: f2 | graphicsBits(effective) };
};

export { buildFeatureWords };
