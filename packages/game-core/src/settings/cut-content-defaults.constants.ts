/* @layer bridge-wasm @kind constants */
import type { CutContentSettings, GameSettings } from '@rotp/features';
import { STARTS_ON_FIXES } from './starts-on-fixes.constants';

const CUT_CONTENT_DEFAULTS: CutContentSettings & Pick<GameSettings, 'bugFixToggles'> = {
  skullStatue: true,
  quarterMagic: false,
  duckWingFrame: true,
  bullyFriendSad: true,
  soldierHelmets: true,
  cannonTroopers: true,
  largeHylianGlyphs: true,
  wantedSignName: true,
  originalEasternSymbol: true,
  bugFixToggles: { kholdstareShellPaletteRange: true, mountainGraphics: true, ...STARTS_ON_FIXES },
};

export { CUT_CONTENT_DEFAULTS };
