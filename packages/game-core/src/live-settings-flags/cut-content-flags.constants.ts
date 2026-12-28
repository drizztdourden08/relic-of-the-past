/* @layer bridge-wasm @kind constants */
import type { CutContentSettings } from '@rotp/features';

const CUT_CONTENT_FLAGS: Record<keyof CutContentSettings, number> = {
  skullStatue: 2097152,
  quarterMagic: 4194304,
  duckWingFrame: 8388608,
  bullyFriendSad: 16777216,
  soldierHelmets: 33554432,
  cannonTroopers: 67108864,
  largeHylianGlyphs: 134217728,
  wantedSignName: 268435456,
  originalEasternSymbol: 536870912,
};

export { CUT_CONTENT_FLAGS };
