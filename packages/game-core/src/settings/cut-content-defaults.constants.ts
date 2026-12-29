/* @layer bridge-wasm @kind constants */
import type { CutContentSettings, GameSettings } from '@rotp/features';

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
  bugFixToggles: { kholdstareShellPaletteRange: true, mountainGraphics: true },
};

export { CUT_CONTENT_DEFAULTS };
